const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, 'src', 'app', 'tools');
const dirs = fs.readdirSync(toolsDir);

dirs.forEach((dir) => {
  const actionsPath = path.join(toolsDir, dir, 'actions.ts');
  if (fs.existsSync(actionsPath)) {
    let content = fs.readFileSync(actionsPath, 'utf8');

    // Skip if already injected
    if (content.includes('// Save AI interaction to backend')) {
      return;
    }

    // Add import if missing
    if (!content.includes("import { cookies }")) {
      content = content.replace("'use server';", "'use server';\n\nimport { cookies } from 'next/headers';");
    }

    // Inject logging logic
    const injection = `
      // Save AI interaction to backend
      try {
        const token = (await cookies()).get('token')?.value;
        if (token) {
          const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
          await fetch(\`\${API_URL}/ai\`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: \`Bearer \${token}\`,
            },
            body: JSON.stringify({
              toolName: '${dir}',
              prompt: 'Analysis request',
              response: typeof result === 'string' ? result : JSON.stringify(result),
            }),
          });
        }
      } catch (err) {
        console.error('Failed to log AI interaction:', err);
      }
`;

    content = content.replace('if (result) {', `if (result) {${injection}`);
    
    fs.writeFileSync(actionsPath, content);
    console.log(`Injected tracking into ${dir}/actions.ts`);
  }
});

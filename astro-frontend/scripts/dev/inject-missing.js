const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, 'src', 'app', 'tools');
const dirs = fs.readdirSync(toolsDir);

dirs.forEach((dir) => {
  const actionsPath = path.join(toolsDir, dir, 'actions.ts');
  if (fs.existsSync(actionsPath)) {
    let content = fs.readFileSync(actionsPath, 'utf8');

    // Skip if already has fetch call
    if (content.includes('fetch(`${API_URL}/ai`')) {
      return;
    }

    // Add import if missing
    if (!content.includes("import { cookies }")) {
      content = content.replace("'use server';", "'use server';\n\nimport { cookies } from 'next/headers';");
    }

    // Find the return statement that indicates success
    // e.g. "return {" followed by "message: '... successfully'" or similar.
    // It's usually inside the try block right before the catch block.
    
    // We can use a regex to find the last return statement inside the try block
    const returnRegex = /return\s*\{[\s\S]*?message:\s*['"][^'"]*success[^'"]*['"][\s\S]*?\};/m;
    const match = content.match(returnRegex);
    
    if (match) {
        const returnBlock = match[0];
        
        const injection = `
    const finalResponse = ${returnBlock.replace('return ', '')}
    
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
            prompt: '${dir} calculation',
            response: JSON.stringify(finalResponse),
          }),
        });
      }
    } catch (err) {
      console.error('Failed to log AI interaction:', err);
    }

    return finalResponse;`;

        content = content.replace(returnBlock, injection);
        fs.writeFileSync(actionsPath, content);
        console.log(`Injected tracking into ${dir}/actions.ts`);
    } else {
        console.log(`Could not find return block in ${dir}/actions.ts`);
    }
  }
});

'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { faceReadingAction, type FormState } from '@/app/tools/face-reading/actions';
import type { FaceReadingOutput } from '@/ai/flows/face-reading-flow';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Camera, Upload, Smile, RefreshCw, Sparkles, ShieldCheck } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || disabled} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        <>
          <Smile className="mr-2 h-4 w-4" /> Analyze My Face
        </>
      )}
    </Button>
  );
}

const initialState: FormState = { message: '' };

function ResultDisplay({ result }: { result: FaceReadingOutput }) {
    return (
        <ReportDisplay title="Face Reading Analysis" fileName="face-reading-report">
            <div className="space-y-6 text-left">
                <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
                    <p className="eyebrow">
                        <Sparkles className="h-3.5 w-3.5" /> Overall Analysis
                    </p>
                    <p className="mt-2 font-headline text-4xl font-extrabold text-gold">{result.faceShape.shape}</p>
                    <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed text-muted-foreground">{result.overallAnalysis}</p>
                </div>

                <div>
                    <p className="eyebrow mb-3">Feature by feature</p>
                    <Accordion type="single" collapsible className="w-full space-y-3">
                        <AccordionItem value="faceShape" className="m3-card border px-4">
                            <AccordionTrigger className="gap-3 text-left hover:no-underline">
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Face Shape</span>
                                    <span className="block break-words font-headline text-base font-bold">{result.faceShape.shape}</span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="leading-relaxed text-muted-foreground">{result.faceShape.interpretation}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="forehead" className="m3-card border px-4">
                            <AccordionTrigger className="gap-3 text-left hover:no-underline">
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Forehead</span>
                                    <span className="block break-words font-headline text-base font-bold">{result.forehead.type}</span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="leading-relaxed text-muted-foreground">{result.forehead.interpretation}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="eyes" className="m3-card border px-4">
                            <AccordionTrigger className="gap-3 text-left hover:no-underline">
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Eyes</span>
                                    <span className="block break-words font-headline text-base font-bold">{result.eyes.type}</span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="leading-relaxed text-muted-foreground">{result.eyes.interpretation}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="nose" className="m3-card border px-4">
                            <AccordionTrigger className="gap-3 text-left hover:no-underline">
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nose</span>
                                    <span className="block break-words font-headline text-base font-bold">{result.nose.type}</span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="leading-relaxed text-muted-foreground">{result.nose.interpretation}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="lips" className="m3-card border px-4">
                            <AccordionTrigger className="gap-3 text-left hover:no-underline">
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lips</span>
                                    <span className="block break-words font-headline text-base font-bold">{result.lips.type}</span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="leading-relaxed text-muted-foreground">{result.lips.interpretation}</AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </ReportDisplay>
    );
}

export function FaceReadingForm() {
    const [state, formAction] = useActionState(faceReadingAction, initialState);
    const { toast } = useToast();
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageData, setImageData] = useState<string>('');
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (state.message && !state.result) {
            toast({
                title: 'Error',
                description: state.message,
                variant: 'destructive',
            });
        }
    }, [state, toast]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const dataUri = reader.result as string;
                setImagePreview(dataUri);
                setImageData(dataUri);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCameraToggle = async () => {
        if (isCameraOn) {
            // Turn camera off
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
            setIsCameraOn(false);
            setHasCameraPermission(null);
        } else {
            // Turn camera on
            setIsCameraOn(true);
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
                setHasCameraPermission(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                toast({
                    variant: 'destructive',
                    title: 'Camera Access Denied',
                    description: 'Please enable camera permissions in your browser settings.',
                });
                setIsCameraOn(false);
            }
        }
    };

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d')?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUri = canvas.toDataURL('image/jpeg');
            setImagePreview(dataUri);
            setImageData(dataUri);
            handleCameraToggle(); // Turn off camera after capture
        }
    };
    
    const resetAll = () => {
        setImagePreview(null);
        setImageData('');
        if(isCameraOn) handleCameraToggle();
        if(fileInputRef.current) fileInputRef.current.value = '';
    }

    if (state.result) {
        return (
            <div className="text-center">
                <ResultDisplay result={state.result} />
                <Button variant="outline" size="lg" onClick={() => window.location.reload()} className="mt-8 w-full md:w-auto">
                    <RefreshCw className="mr-2" />
                    Try Another Photo
                </Button>
            </div>
        )
    }

    return (
        <div>
            <form action={formAction}>
                <input type="hidden" name="imageDataUri" value={imageData} />
                <div className="space-y-4">
                    {!imagePreview && !isCameraOn && (
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                            <Button type="button" size="lg" variant="outline" onClick={() => fileInputRef.current?.click()}>
                                <Upload className="mr-2 h-4 w-4" /> Upload Photo
                            </Button>
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                            <Button type="button" size="lg" onClick={handleCameraToggle}>
                                <Camera className="mr-2 h-4 w-4" /> Use Camera
                            </Button>
                        </div>
                    )}
                    
                    {isCameraOn && (
                        <div className="m3-card p-2 md:p-3">
                            <video ref={videoRef} className="aspect-video w-full rounded-xl bg-muted" autoPlay muted playsInline />
                            <canvas ref={canvasRef} className="hidden" />
                            {hasCameraPermission === false && (
                                <Alert variant="destructive" className="mt-2">
                                    <AlertTitle>Camera Access Required</AlertTitle>
                                    <AlertDescription>Please allow camera access to use this feature.</AlertDescription>
                                </Alert>
                            )}
                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <Button type="button" variant="secondary" onClick={handleCameraToggle}>Cancel</Button>
                                <Button type="button" onClick={handleCapture} disabled={!hasCameraPermission}>Capture Photo</Button>
                            </div>
                        </div>
                    )}
                    
                    {imagePreview && (
                        <div className="m3-card p-2 md:p-3">
                            <Image src={imagePreview} alt="Preview" width={500} height={400} className="max-h-80 w-full rounded-xl object-contain" />
                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <Button variant="outline" type="button" onClick={resetAll}>
                                    <RefreshCw className="mr-2 h-4 w-4" /> Change Photo
                                </Button>
                                <SubmitButton disabled={!imageData} />
                            </div>
                        </div>
                    )}
                    <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--gold-ink))]" />
                        Your privacy is important. Photos are not stored after analysis.
                    </p>
                </div>
            </form>
        </div>
    );
}

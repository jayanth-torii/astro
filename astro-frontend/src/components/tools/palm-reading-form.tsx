'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { palmReadingAction, type FormState } from '@/app/tools/palm-reading/actions';
import type { PalmReadingOutput } from '@/ai/flows/palm-reading-flow';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Camera, Upload, Hand, RefreshCw, Sparkles, Activity, Brain, Heart, Route, ShieldCheck } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending || disabled} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        <>
          <Hand className="mr-2 h-4 w-4" /> Analyze My Palm
        </>
      )}
    </Button>
  );
}

const initialState: FormState = { message: '' };

function ResultDisplay({ result }: { result: PalmReadingOutput }) {
    const lines = [
        { value: 'lifeLine', icon: Activity, title: 'Life Line', text: result.lifeLine.interpretation },
        { value: 'headLine', icon: Brain, title: 'Head Line', text: result.headLine.interpretation },
        { value: 'heartLine', icon: Heart, title: 'Heart Line', text: result.heartLine.interpretation },
        { value: 'fateLine', icon: Route, title: 'Fate Line', text: result.fateLine.interpretation },
    ];
    return (
        <ReportDisplay title="Palm Reading Analysis" fileName="palm-reading-report">
            <div className="m3-card space-y-6 p-5 text-left md:p-6">
                <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
                    <p className="eyebrow mb-2">
                        <Sparkles className="h-3.5 w-3.5" /> Overall Analysis
                    </p>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{result.overallAnalysis}</p>
                </div>

                <div>
                    <p className="eyebrow mb-1">
                        <Hand className="h-3.5 w-3.5" /> The major lines
                    </p>
                    <Accordion type="single" collapsible className="w-full" defaultValue="lifeLine">
                        {lines.map(({ value, icon: Icon, title, text }) => (
                            <AccordionItem key={value} value={value}>
                                <AccordionTrigger className="min-h-11 text-left">
                                    <span className="flex items-center gap-3">
                                        <span className="icon-tile h-9 w-9 shrink-0"><Icon className="h-5 w-5" /></span>
                                        <strong className="text-base">{title}</strong>
                                    </span>
                                </AccordionTrigger>
                                <AccordionContent className="text-sm leading-relaxed text-foreground/85 md:text-base">{text}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </ReportDisplay>
    );
}

export function PalmReadingForm() {
    const [state, formAction] = useActionState(palmReadingAction, initialState);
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
                <Button onClick={() => window.location.reload()} variant="outline" size="lg" className="mt-6 w-full sm:w-auto">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Another Palm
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
                        <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-[hsl(var(--gold-ink))]/30 bg-[hsl(var(--gold-soft))]/20 px-4 py-8 text-center md:py-10">
                            <span className="icon-tile h-14 w-14"><Hand className="h-7 w-7" /></span>
                            <p className="mt-3 font-semibold">Add a photo of your palm</p>
                            <p className="mt-1 text-sm text-muted-foreground">Upload a picture or use your camera.</p>
                            <div className="mt-5 flex w-full flex-wrap justify-center gap-3">
                                <Button type="button" variant="outline" className="min-w-[150px] flex-1 sm:flex-none" onClick={() => fileInputRef.current?.click()}>
                                    <Upload className="mr-2 h-4 w-4" /> Upload Photo
                                </Button>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                                <Button type="button" className="min-w-[150px] flex-1 sm:flex-none" onClick={handleCameraToggle}>
                                    <Camera className="mr-2 h-4 w-4" /> Use Camera
                                </Button>
                            </div>
                        </div>
                    )}

                    {isCameraOn && (
                        <div className="rounded-2xl border-2 border-dashed border-[hsl(var(--gold-ink))]/30 p-2 sm:p-3">
                            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[hsl(var(--night))]">
                                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                                <canvas ref={canvasRef} className="hidden" />
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <div className="w-[70%] h-[80%] border-4 border-dashed border-primary/70 rounded-2xl bg-black/10 flex items-center justify-center">
                                         <Hand className="text-primary/20 w-24 h-24 md:w-32 md:h-32" />
                                    </div>
                                    <p className="absolute bottom-3 mx-3 text-center text-white text-xs sm:text-sm bg-black/50 px-3 py-1 rounded-full">
                                        Position your palm inside the frame
                                    </p>
                                </div>
                            </div>
                            {hasCameraPermission === false && (
                                <Alert variant="destructive" className="mt-2 rounded-xl">
                                    <AlertTitle>Camera Access Required</AlertTitle>
                                    <AlertDescription>Please allow camera access to use this feature.</AlertDescription>
                                </Alert>
                            )}
                            <div className="mt-3 flex flex-wrap gap-3">
                                <Button type="button" variant="secondary" className="min-w-[140px] flex-1" onClick={handleCameraToggle}>Cancel</Button>
                                <Button type="button" className="min-w-[140px] flex-1" onClick={handleCapture} disabled={!hasCameraPermission}>
                                    <Camera className="mr-2 h-4 w-4" /> Capture Photo
                                </Button>
                            </div>
                        </div>
                    )}

                    {imagePreview && (
                        <div className="rounded-2xl border-2 border-dashed border-[hsl(var(--gold-ink))]/30 p-2 sm:p-3">
                            <div className="overflow-hidden rounded-xl bg-muted">
                                <Image src={imagePreview} alt="Preview" width={500} height={400} className="w-full object-contain max-h-80" data-ai-hint="hand palm" />
                            </div>
                            <div className="mt-3 flex flex-wrap gap-3">
                                <Button variant="outline" type="button" className="min-w-[140px] flex-1" onClick={resetAll}>
                                    <RefreshCw className="mr-2 h-4 w-4" /> Change Photo
                                </Button>
                                <div className="min-w-[180px] flex-[2]">
                                    <SubmitButton disabled={!imageData} />
                                </div>
                            </div>
                        </div>
                    )}
                    <p className="flex items-start justify-center gap-2 text-center text-xs text-muted-foreground">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--gold-ink))]" />
                        <span>Your privacy is important. Photos are not stored after analysis. For best results, use a clear, well-lit picture of your dominant hand.</span>
                    </p>
                </div>
            </form>
        </div>
    );
}

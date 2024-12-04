import { Progress } from "@/components/ui/progress"

interface ProgressBarProps {
  steps: string[];
  currentStep: number;
}

 function ProgressBar({ steps, currentStep }: ProgressBarProps) {
  const progress = (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <Progress value={progress} className="w-full" />
      <div className="flex justify-between mt-2">
        {steps.map((step, index) => (
          <div key={index} className={`text-sm ${index <= currentStep ? 'text-primary' : 'text-muted-foreground'}`}>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressBar;
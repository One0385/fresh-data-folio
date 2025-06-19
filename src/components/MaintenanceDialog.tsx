
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wrench, Clock, Shield } from "lucide-react";

interface MaintenanceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "github" | "demo" | "nda";
}

const MaintenanceDialog = ({ open, onOpenChange, type }: MaintenanceDialogProps) => {
  const isGithub = type === "github";
  const isDemo = type === "demo";
  const isNDA = type === "nda";
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader className="text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/20">
            {isNDA ? (
              <Shield className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            ) : isGithub ? (
              <Wrench className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            ) : (
              <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            )}
          </div>
          <DialogTitle className="text-xl text-center">
            {isNDA 
              ? "Confidential Project" 
              : isGithub 
                ? "GitHub Repository Coming Soon!" 
                : "Live Demo Coming Soon!"}
          </DialogTitle>
          <DialogDescription className="text-center space-y-3">
            {isNDA ? (
              <>
                <p className="text-gray-600 dark:text-gray-300">
                  This project was developed for a corporate client and contains sensitive business information.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Due to Non-Disclosure Agreement (NDA) and Privacy & Confidentiality terms, 
                  detailed code and live demonstrations cannot be shared publicly. 🔒
                </p>
              </>
            ) : (
              <>
                <p className="text-gray-600 dark:text-gray-300">
                  {isGithub 
                    ? "The GitHub repositories for these projects are currently being organized and documented." 
                    : "Live demos are being prepared and will be available soon."}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Everything will be updated in the future as the portfolio is under maintenance. 
                  Thank you for your patience! 🚧
                </p>
              </>
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center pt-4">
          <Button onClick={() => onOpenChange(false)} className="w-full sm:w-auto">
            Got it!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MaintenanceDialog;

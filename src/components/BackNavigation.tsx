import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

interface BackNavigationProps {
  customPath?: string;
  showText?: boolean;
  className?: string;
}

const BackNavigation = ({ customPath, showText = true, className = "" }: BackNavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const handleBackClick = () => {
    if (customPath) {
      navigate(customPath);
    } else {
      // Check if there's history to go back to
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        // If no history, go to dashboard
        navigate('/');
      }
    }
  };

  // Don't show back button on the dashboard/home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleBackClick}
      className={`flex items-center gap-2 hover:bg-muted ${className}`}
    >
      <ArrowLeft className="h-4 w-4" />
      {showText && (
        <span className="text-sm font-medium">
          {t('navigation.back', 'Back')}
        </span>
      )}
    </Button>
  );
};

export default BackNavigation;
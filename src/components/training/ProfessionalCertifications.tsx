import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import powerBiBadge from '@/assets/power-bi-badge.png';

interface ProfessionalCertificationsProps {
  selectedCategory?: string;
}

const ProfessionalCertifications = ({
  selectedCategory = 'All',
}: ProfessionalCertificationsProps) => {
  if (selectedCategory !== 'All' && selectedCategory !== 'Business Intelligence') {
    return null;
  }

  return (
    <div className="mb-14">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Featured Professional Certification
      </h2>

      <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-shrink-0">
            <img
              src={powerBiBadge}
              alt="Microsoft Certified Power BI Data Analyst Associate"
              className="h-24 w-24 object-contain"
            />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300 border-0 text-xs">
                <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                Verified Microsoft Credential
              </Badge>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Credential ID: 37660A29D83E910E
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              PL-300: Microsoft Certified Power BI Data Analyst Associate
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1">
                <Award className="h-4 w-4 text-amber-500" /> Microsoft
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4 text-slate-400" /> Issued Sep 2025 · Expires Sep 2027
              </span>
            </p>
          </div>

          <Button
            size="sm"
            className="rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white flex-shrink-0"
            onClick={() =>
              window.open(
                'https://learn.microsoft.com/api/credentials/share/en-us/LokmanHakimMuhd-0198/37660A29D83E910E?sharingId=1A076AD3E2600219',
                '_blank',
                'noopener,noreferrer'
              )
            }
          >
            Verify Credential
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfessionalCertifications;


import { Award, Wrench, Coffee, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import microsoftBadge from '@/assets/microsoft-certified-badge.png';

interface ProfessionalCertificationsProps {
  selectedCategory?: string;
}

const ProfessionalCertifications = ({ selectedCategory = 'All' }: ProfessionalCertificationsProps) => {
  const certifications = [
    {
      title: "PL-300: Microsoft Certified Power BI Data Analyst Associate",
      provider: "Microsoft",
      category: "Business Intelligence",
      status: "PASSED! 🎉",
      description: "Successfully achieved Microsoft certification! Ready to power up with BI! ⚡",
      color: "from-red-500 to-red-600",
      credentialUrl: "https://learn.microsoft.com/api/credentials/share/en-us/LokmanHakimMuhd-0198/37660A29D83E910E?sharingId=1A076AD3E2600219",
      isPassed: true
    },
    {
      title: "CLF-C02: AWS Certified Cloud Practitioner",
      provider: "Amazon Web Services", 
      category: "Cloud Computing",
      status: "Preparing (learning the cloud basics!)",
      description: "Currently studying for CLF-C02... Cloud computing here I come! ☁️",
      color: "from-amber-500 to-amber-600",
      isPassed: false
    }
  ];

  // Filter certifications based on selected category
  const filteredCertifications = selectedCategory === 'All' 
    ? certifications 
    : certifications.filter(cert => cert.category === selectedCategory);

  if (filteredCertifications.length === 0) {
    return null;
  }

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Professional Certifications
      </h2>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {filteredCertifications.map((cert, index) => (
          <Card key={index} className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 relative overflow-hidden ${cert.isPassed ? '' : 'opacity-70'}`}>
            {/* Success Overlay for Passed Certifications */}
            {cert.isPassed && (
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 flex items-center justify-center z-10">
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-2 border-dashed border-green-500 text-center">
                  <img src={microsoftBadge} alt="Microsoft Certified" className="h-12 w-12 mx-auto mb-3" />
                  <h4 className="font-bold text-green-800 dark:text-green-300 mb-2">CERTIFIED! 🎉</h4>
                  <p className="text-sm text-green-700 dark:text-green-400 mb-3">
                    {cert.description}
                  </p>
                  {cert.credentialUrl && (
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white"
                      onClick={() => window.open(cert.credentialUrl, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Credential
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Under Maintenance Overlay for In Progress */}
            {!cert.isPassed && (
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 flex items-center justify-center z-10">
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-2 border-dashed border-yellow-500 text-center">
                  <Wrench className="h-8 w-8 text-yellow-600 mx-auto mb-3 animate-pulse" />
                  <h4 className="font-bold text-yellow-800 dark:text-yellow-300 mb-2">Under Construction 🚧</h4>
                  <p className="text-sm text-yellow-700 dark:text-yellow-400">
                    {cert.description}
                  </p>
                </div>
              </div>
            )}
            
            <CardContent className={`p-6 ${cert.isPassed ? '' : 'opacity-50'}`}>
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${cert.color} flex items-center justify-center mb-4`}>
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                <span className={`font-bold ${cert.category === 'Business Intelligence' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}>
                  {cert.title.split(':')[0]}:
                </span> {cert.title.split(': ')[1]}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{cert.provider}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${cert.color} text-white mb-4`}>
                {cert.category}
              </span>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Coffee className="mr-2 h-4 w-4" />
                Status: {cert.status}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProfessionalCertifications;

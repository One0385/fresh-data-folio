
import { Award, Wrench, Coffee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface ProfessionalCertificationsProps {
  selectedCategory?: string;
}

const ProfessionalCertifications = ({ selectedCategory = 'All' }: ProfessionalCertificationsProps) => {
  const certifications = [
    {
      title: "PL-300: Microsoft Certified Power BI Data Analyst",
      provider: "Microsoft",
      category: "Business Intelligence",
      status: "Preparing (fueled by coffee and determination)",
      description: "Currently cramming for PL-300... Please excuse the brain fog! ☕",
      color: "from-red-500 to-red-600"
    },
    {
      title: "CLF-C02: AWS Certified Cloud Practitioner",
      provider: "Amazon Web Services", 
      category: "Cloud Computing",
      status: "Preparing (learning the cloud basics!)",
      description: "Currently studying for CLF-C02... Cloud computing here I come! ☁️",
      color: "from-amber-500 to-amber-600"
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
          <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 relative overflow-hidden">
            {/* Under Maintenance Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 flex items-center justify-center z-10">
              <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-2 border-dashed border-yellow-500 text-center">
                <Wrench className="h-8 w-8 text-yellow-600 mx-auto mb-3 animate-pulse" />
                <h4 className="font-bold text-yellow-800 dark:text-yellow-300 mb-2">Under Construction 🚧</h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-400">
                  {cert.description}
                </p>
              </div>
            </div>
            
            <CardContent className="p-6 opacity-50">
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

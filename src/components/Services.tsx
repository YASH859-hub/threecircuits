import { motion } from 'motion/react';
import aiAgentImg from '../assets/images/ai_agent_customer_support_1779995855195.png';
import aiSalesImg from '../assets/images/ai_sales_dashboard_1779995877039.png';
import analyticsImg from '../assets/images/analytics_dashboard_1779995898327.png';
import crmImg from '../assets/images/custom_crm_system_1779995925158.png';
import workflowImg from '../assets/images/workflow_automation_1779995942586.png';
import DataPlatformImg from '../assets/images/enterprise_data_platform_1779995957183.png';

const services = [
  {
    image: aiAgentImg,
    category: "AI AGENTS",
    categoryColor: "text-blue-600",
    title: "AI Customer Support Platform"
  },
  {
    image: aiSalesImg,
    category: "AUTOMATION",
    categoryColor: "text-emerald-500",
    title: "AI Sales Assistant"
  },
  {
    image: analyticsImg,
    category: "DATA & ANALYTICS",
    categoryColor: "text-orange-500",
    title: "Business Analytics Dashboard"
  },
  {
    image: crmImg,
    category: "SOFTWARE DEV",
    categoryColor: "text-purple-600",
    title: "Custom CRM System"
  },
  {
    image: workflowImg,
    category: "AUTOMATION",
    categoryColor: "text-blue-600",
    title: "Workflow Automation Engine"
  },
  {
    image: DataPlatformImg,
    category: "INFRASTRUCTURE",
    categoryColor: "text-red-500",
    title: "Enterprise Data Platform"
  }
];

export default function Services() {
  return (
    <section id="solutions" className="py-32 bg-surface-offwhite relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="font-display text-4xl font-bold text-tc-dark mb-4 tracking-tight">Enterprise Solutions</h2>
          <p className="text-tc-dark/60 text-lg font-light">
            Scalable, intelligent tools designed to accelerate your business operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-[24px] p-3 shadow-sm border border-black/[0.04] flex flex-col group hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
            >
              <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-gray-100 mb-5 relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>
              <div className="px-3 pb-4">
                <div className={`text-[11px] font-bold tracking-wider uppercase mb-2 ${service.categoryColor}`}>
                  {service.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 leading-tight">
                  {service.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { servicesData } from '../data/servicesData';

function ServiceCard({ service, onExplore }) {
  return (
    <div 
      onClick={() => onExplore(service.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExplore(service.id);
        }
      }}
      role="button"
      tabIndex={0}
      className="p-space-lg rounded-2xl glass-panel card-3d-tilt hover:border-secondary-container/60 flex flex-col justify-between group cursor-pointer"
    >
      <div>
        <div className="w-14 h-14 rounded-xl bg-white/80 border border-primary/10 shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors mb-space-md">
          <span className="material-symbols-outlined text-[32px]">{service.icon}</span>
        </div>
        <h3 className="font-headline-sm text-xl text-primary font-bold mb-space-xs group-hover:text-secondary transition-colors">
          {service.title}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {service.shortDescription}
        </p>
      </div>

      <div className="inline-flex items-center gap-space-xs font-title-md text-sm font-semibold text-secondary group-hover:text-secondary-container transition-colors mt-space-lg pt-space-xs border-t border-primary/10">
        <span>Explore Practice</span>
        <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span>
      </div>
    </div>
  );
}

export default function Services({ setCurrentPage, onSelectService }) {
  const handleExplore = (serviceId) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    if (setCurrentPage) {
      setCurrentPage('service-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full py-space-xl lg:py-24" id="services-directory">
      <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-space-xl">
          <span className="px-space-md py-1 rounded-full bg-surface-container-high text-secondary font-label-md text-label-md font-medium mb-space-sm">
            Our services
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-[42px] text-primary font-bold tracking-tight mb-space-sm">
            Comprehensive Assurance &amp; Advisory Services
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            We provide a range of assurance and advisory services to a wide range of industries which includes but is not limited to the following :
          </p>
        </div>

        {/* 9 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {servicesData.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              onExplore={handleExplore}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-space-xl flex flex-col sm:flex-row items-center justify-center gap-space-md text-center">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Need customized advisory for your industry?
          </p>
          <a
            className="inline-flex items-center gap-space-xs px-space-xl py-3 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer"
            href="#contact-us"
            onClick={(e) => {
              e.preventDefault();
              if (setCurrentPage) {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <span>Speak With Our Partners</span>
            <span className="material-symbols-outlined text-[20px]">
              arrow_forward
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PAGE_CONTENT } from '../constants';
import { Reveal } from '../components/Reveal';
import { CheckCircle, Clock, Zap } from 'lucide-react';

const SubPage: React.FC = () => {
  const { section, subSection } = useParams<{ section: string; subSection: string }>();
  const path = `/${section}/${subSection}`;
  const content = PAGE_CONTENT[path];

  if (!content) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-tech-darker pt-20">
      {/* Page Hero */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <img 
          src={content.heroImage} 
          alt={content.title} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/70"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
              {content.title}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl text-gray-300 font-light">
              {content.subtitle}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        {content.sections.map((block, index) => (
          <div key={index}>
            {/* Standard Layout (Text + Image) */}
            {(!block.type || block.type === 'standard') && (
              <div className={`flex flex-col md:flex-row items-center gap-12 ${block.reverse ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <Reveal>
                    <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-6 relative">
                      {block.title}
                      <span className="absolute -bottom-2 left-0 w-20 h-1 bg-primary-500 rounded-full"></span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                      {block.content}
                    </p>
                  </Reveal>
                </div>
                {block.image && (
                  <div className="flex-1 w-full">
                    <Reveal delay={0.2}>
                      <img 
                        src={block.image} 
                        alt={block.title} 
                        className="rounded-2xl shadow-2xl w-full h-auto hover:scale-[1.02] transition-transform duration-500"
                      />
                    </Reveal>
                  </div>
                )}
              </div>
            )}

            {/* Timeline Layout */}
            {block.type === 'timeline' && (
              <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-4">{block.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">{block.content}</p>
                </div>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                  {block.listItems?.map((item, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary-500 group-[.is-active]:bg-emerald-500 text-primary-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                          <Clock className="w-5 h-5 text-white" />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                           <div className="font-bold text-gray-900 dark:text-white">{item.split(':')[0]}</div>
                           <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">{item.split(':')[1]}</div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {/* Grid Layout */}
            {block.type === 'grid' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">{block.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-3xl mx-auto">{block.content}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {block.listItems?.map((item, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all border-l-4 border-primary-500">
                        <div className="bg-primary-50 dark:bg-primary-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                          <CheckCircle className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">{item}</h3>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubPage;
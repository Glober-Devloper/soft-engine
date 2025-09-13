import React, { useState } from 'react';
import { ChevronRight, ChevronDown, BookOpen, Clock, Users, CheckCircle } from 'lucide-react';
import { unitsData } from '../data/unitsData';

interface UnitsSectionProps {
  selectedUnit: number | null;
  setSelectedUnit: (unit: number | null) => void;
  preview?: boolean;
}

const UnitsSection: React.FC<UnitsSectionProps> = ({ selectedUnit, setSelectedUnit, preview = false }) => {
  const [expandedTopics, setExpandedTopics] = useState<{ [key: string]: boolean }>({});

  const toggleTopic = (topicId: string) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  if (selectedUnit !== null) {
    const unit = unitsData.find(u => u.id === selectedUnit);
    if (!unit) return <div>Unit not found</div>;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setSelectedUnit(null)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
          Back to All Units
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">{unit.title}</h1>
              <p className="text-slate-600">{unit.duration} • {unit.topics.length} Topics</p>
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">{unit.description}</p>
        </div>

        <div className="space-y-6">
          {unit.topics.map((topic, index) => {
            const topicId = `${unit.id}-${index}`;
            const isExpanded = expandedTopics[topicId];

            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleTopic(topicId)}
                  className="w-full p-6 text-left hover:bg-slate-50 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">{index + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800">{topic.title}</h3>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-500" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6">
                    <div className="border-l-4 border-blue-200 pl-6 space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-3">Overview</h4>
                        <p className="text-slate-700 leading-relaxed">{topic.content}</p>
                      </div>

                      {topic.examples && topic.examples.length > 0 && (
                        <div>
                          <h4 className="text-lg font-semibold text-slate-800 mb-3">Examples</h4>
                          <div className="space-y-4">
                            {topic.examples.map((example, exIndex) => (
                              <div key={exIndex} className="bg-slate-50 p-4 rounded-lg">
                                <h5 className="font-semibold text-slate-800 mb-2">{example.title}</h5>
                                <p className="text-slate-700">{example.description}</p>
                                {example.code && (
                                  <pre className="mt-3 p-3 bg-slate-800 text-slate-200 rounded text-sm overflow-x-auto">
                                    <code>{example.code}</code>
                                  </pre>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {topic.keyPoints && topic.keyPoints.length > 0 && (
                        <div>
                          <h4 className="text-lg font-semibold text-slate-800 mb-3">Key Points</h4>
                          <ul className="space-y-2">
                            {topic.keyPoints.map((point, pointIndex) => (
                              <li key={pointIndex} className="flex items-start space-x-2">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-slate-700">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const displayUnits = preview ? unitsData.slice(0, 3) : unitsData;

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Study Units
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive coverage of all Software Engineering topics with detailed explanations and practical examples
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayUnits.map((unit) => (
            <div
              key={unit.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
              onClick={() => setSelectedUnit(unit.id)}
            >
              <div className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {unit.title}
                </h3>
                
                <p className="text-slate-600 mb-4 line-clamp-3">
                  {unit.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{unit.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{unit.topics.length} Topics</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors flex items-center group-hover:translate-x-1">
                    Study Now
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {preview && (
          <div className="text-center mt-8">
            <button
              onClick={() => setSelectedUnit(null)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View All Units
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default UnitsSection;
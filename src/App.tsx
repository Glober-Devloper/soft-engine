import React, { useState } from 'react';
import { BookOpen, Menu, X, Home, FileText, Brain, Award, Search } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import UnitsSection from './components/UnitsSection';
import ExamPreparation from './components/ExamPreparation';
import MCQTest from './components/MCQTest';
import Footer from './components/Footer';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'units':
        return <UnitsSection selectedUnit={selectedUnit} setSelectedUnit={setSelectedUnit} />;
      case 'exam':
        return <ExamPreparation />;
      case 'test':
        return <MCQTest />;
      default:
        return (
          <>
            <Hero setCurrentSection={setCurrentSection} />
            <UnitsSection selectedUnit={null} setSelectedUnit={setSelectedUnit} preview={true} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header currentSection={currentSection} setCurrentSection={setCurrentSection} />
      {renderCurrentSection()}
      <Footer />
    </div>
  );
}

export default App;
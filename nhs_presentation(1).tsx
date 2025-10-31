import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Users, TrendingDown, Clock, DollarSign, Calendar } from 'lucide-react';

const NHSPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      type: 'title',
      content: (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-900 to-blue-700 text-white">
          <div className="text-8xl mb-8">🏥</div>
          <h1 className="text-6xl font-bold mb-4">The NHS</h1>
          <h2 className="text-3xl mb-8">Britain's Healthcare Revolution</h2>
          <p className="text-xl opacity-90">From 1948 to Today: Pride, Principles & Challenges</p>
        </div>
      )
    },
    
    // Slide 2: Hook - National Pride
    {
      type: 'content',
      content: (
        <div className="p-12 bg-gradient-to-br from-blue-50 to-white h-full">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">Britain's Greatest Pride</h2>
          <div className="flex items-center justify-center mb-8">
            <img 
              src="https://ichef.bbci.co.uk/news/976/cpsprodpb/11893/production/_126160354_gettyimages-150050187.jpg" 
              alt="2012 London Olympics NHS tribute with children in hospital beds"
              className="w-full max-w-4xl rounded-2xl shadow-2xl border-4 border-blue-900"
            />
          </div>
          <div className="bg-blue-900 text-white p-8 rounded-2xl text-center">
            <p className="text-7xl font-bold mb-4">54%</p>
            <p className="text-3xl">of Britons say the NHS makes them most proud to be British</p>
          </div>
          <p className="text-xl text-gray-600 mt-6 text-center italic">
            2012 London Olympics Opening Ceremony - NHS Celebration
          </p>
        </div>
      )
    },

    // Slide 3: Timeline
    {
      type: 'content',
      content: (
        <div className="p-12 bg-white h-full">
          <h2 className="text-5xl font-bold text-blue-900 mb-12">The Birth of the NHS</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-300"></div>
            <div className="space-y-16">
              <div className="flex items-center">
                <div className="w-1/2 text-right pr-12">
                  <h3 className="text-3xl font-bold text-blue-900">1942</h3>
                  <p className="text-xl text-gray-700 mt-2">Beveridge Report recommends comprehensive health services</p>
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                <div className="w-1/2"></div>
              </div>
              <div className="flex items-center">
                <div className="w-1/2"></div>
                <div className="w-12 h-12 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                <div className="w-1/2 pl-12">
                  <h3 className="text-3xl font-bold text-blue-900">1946</h3>
                  <p className="text-xl text-gray-700 mt-2">National Health Service Act receives royal assent</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-1/2 text-right pr-12">
                  <h3 className="text-3xl font-bold text-blue-900">5 July 1948</h3>
                  <p className="text-xl text-gray-700 mt-2">NHS officially launches - first Western country with free universal healthcare</p>
                </div>
                <div className="w-12 h-12 bg-blue-700 rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center">
                  <span className="text-2xl">🎉</span>
                </div>
                <div className="w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: Aneurin Bevan
    {
      type: 'content',
      content: (
        <div className="p-12 bg-gradient-to-br from-blue-900 to-blue-700 text-white h-full">
          <h2 className="text-5xl font-bold mb-8">The Founding Father</h2>
          <div className="flex gap-8 items-center">
            <div className="w-1/2 bg-white text-blue-900 p-8 rounded-2xl">
              <div className="text-8xl mb-4 text-center">👨‍⚕️</div>
              <h3 className="text-4xl font-bold text-center mb-4">Aneurin Bevan</h3>
              <p className="text-2xl text-center">Minister of Health</p>
            </div>
            <div className="w-1/2">
              <blockquote className="text-3xl italic border-l-4 border-white pl-6 mb-6">
                "No society can legitimately call itself civilised if a sick person is denied medical aid because of lack of means."
              </blockquote>
              <p className="text-xl mt-4">Created by Clement Attlee's Labour government, Bevan opened the first NHS hospital at Park Hospital, Manchester</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 5: Three Founding Principles
    {
      type: 'content',
      content: (
        <div className="p-12 bg-white h-full">
          <h2 className="text-5xl font-bold text-blue-900 mb-12 text-center">The Three Founding Principles</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-2xl border-4 border-blue-500 flex flex-col items-center text-center">
              <Users className="w-24 h-24 text-blue-600 mb-6" />
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Universal Access</h3>
              <p className="text-xl text-gray-700">Services available to everyone, regardless of background or status</p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-50 p-8 rounded-2xl border-4 border-green-500 flex flex-col items-center text-center">
              <DollarSign className="w-24 h-24 text-green-600 mb-6" />
              <h3 className="text-3xl font-bold text-green-900 mb-4">Free at Point of Use</h3>
              <p className="text-xl text-gray-700">No payment required when receiving treatment or care</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-8 rounded-2xl border-4 border-purple-500 flex flex-col items-center text-center">
              <Heart className="w-24 h-24 text-purple-600 mb-6" />
              <h3 className="text-3xl font-bold text-purple-900 mb-4">Based on Need</h3>
              <p className="text-xl text-gray-700">Care provided according to clinical need, not ability to pay</p>
            </div>
          </div>
          <div className="mt-12 bg-blue-900 text-white p-6 rounded-xl text-center">
            <p className="text-2xl">Funded through general taxation and National Insurance</p>
          </div>
        </div>
      )
    },

    // Slide 6: Satisfaction Graph
    {
      type: 'content',
      content: (
        <div className="p-12 bg-white h-full">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">Public Satisfaction: A Dramatic Decline</h2>
          <div className="relative h-96 bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
            <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-between px-12 pb-8">
              <div className="flex flex-col items-center w-24">
                <div className="bg-green-500 w-full rounded-t-lg" style={{height: '280px'}}></div>
                <p className="text-xl font-bold mt-2">1983</p>
                <p className="text-lg text-gray-600">60%</p>
              </div>
              <div className="flex flex-col items-center w-24">
                <div className="bg-green-400 w-full rounded-t-lg" style={{height: '260px'}}></div>
                <p className="text-xl font-bold mt-2">2010</p>
                <p className="text-lg text-gray-600">57%</p>
              </div>
              <div className="flex flex-col items-center w-24">
                <div className="bg-yellow-400 w-full rounded-t-lg" style={{height: '210px'}}></div>
                <p className="text-xl font-bold mt-2">2019</p>
                <p className="text-lg text-gray-600">49%</p>
              </div>
              <div className="flex flex-col items-center w-24">
                <div className="bg-red-500 w-full rounded-t-lg" style={{height: '90px'}}></div>
                <p className="text-xl font-bold mt-2">2024</p>
                <p className="text-lg text-gray-600">21%</p>
              </div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-xl border-2 border-red-300">
              <p className="text-3xl font-bold text-red-800">59% Dissatisfied</p>
              <p className="text-lg text-gray-700 mt-2">Highest dissatisfaction ever recorded</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl border-2 border-orange-300">
              <p className="text-3xl font-bold text-orange-800">71% Worried</p>
              <p className="text-lg text-gray-700 mt-2">Believe free care will erode in next 10 years</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 7: Four Challenges Overview
    {
      type: 'content',
      content: (
        <div className="p-12 bg-gradient-to-br from-red-50 to-orange-50 h-full">
          <h2 className="text-5xl font-bold text-red-900 mb-12 text-center">Current Challenges Facing the NHS</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border-l-8 border-red-500">
              <Clock className="w-16 h-16 text-red-500 mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Unprecedented Waiting Times</h3>
              <ul className="space-y-2 text-lg text-gray-700">
                <li>• 7.41 million cases on waiting lists</li>
                <li>• Median wait: 13.4 weeks vs 8.0 pre-COVID</li>
                <li>• 191,500 patients waiting over 1 year</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border-l-8 border-orange-500">
              <Users className="w-16 h-16 text-orange-500 mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Severe Workforce Shortages</h3>
              <ul className="space-y-2 text-lg text-gray-700">
                <li>• 27,452 nursing vacancies (6.4% rate)</li>
                <li>• Projected shortage: 571,000 by 2036</li>
                <li>• Nursing applications down 35%</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border-l-8 border-purple-500">
              <DollarSign className="w-16 h-16 text-purple-500 mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Funding Crisis</h3>
              <ul className="space-y-2 text-lg text-gray-700">
                <li>• Only 1% annual increase (2010-2019)</li>
                <li>• Historical average: 3.7% increase</li>
                <li>• Efficiency targets up to 11%</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border-l-8 border-blue-500">
              <Calendar className="w-16 h-16 text-blue-500 mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Aging Population</h3>
              <ul className="space-y-2 text-lg text-gray-700">
                <li>• 77% say NHS unprepared for demands</li>
                <li>• Rising chronic conditions</li>
                <li>• Long COVID impact on workforce</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },

    // Slide 8: Waiting Times Comparison
    {
      type: 'content',
      content: (
        <div className="p-12 bg-white h-full">
          <h2 className="text-5xl font-bold text-red-900 mb-12">The Waiting Time Crisis</h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="bg-green-50 p-8 rounded-2xl border-4 border-green-500">
              <h3 className="text-4xl font-bold text-green-800 mb-6 text-center">2019: Pre-COVID</h3>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl">
                  <p className="text-2xl font-bold text-gray-900">Median Wait Time</p>
                  <p className="text-5xl font-bold text-green-600 mt-2">8.0 weeks</p>
                </div>
                <div className="bg-white p-6 rounded-xl">
                  <p className="text-2xl font-bold text-gray-900">A&E Waiting</p>
                  <p className="text-5xl font-bold text-green-600 mt-2">~40 people</p>
                </div>
              </div>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl border-4 border-red-500">
              <h3 className="text-4xl font-bold text-red-800 mb-6 text-center">2025: Current</h3>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl">
                  <p className="text-2xl font-bold text-gray-900">Median Wait Time</p>
                  <p className="text-5xl font-bold text-red-600 mt-2">13.4 weeks</p>
                  <p className="text-xl text-red-700 mt-2">↑ 67.5% increase</p>
                </div>
                <div className="bg-white p-6 rounded-xl">
                  <p className="text-2xl font-bold text-gray-900">A&E Waiting</p>
                  <p className="text-5xl font-bold text-red-600 mt-2">~100 people</p>
                  <p className="text-xl text-red-700 mt-2">↑ 150% increase</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 bg-orange-100 p-6 rounded-xl border-2 border-orange-400">
            <p className="text-2xl text-center text-orange-900">
              <span className="font-bold">Real Impact:</span> Only 74.6% of cancer patients diagnosed within 28 days (below 75% target)
            </p>
          </div>
        </div>
      )
    },

    // Slide 9: Key Statistics Summary
    {
      type: 'content',
      content: (
        <div className="p-12 bg-gradient-to-br from-blue-900 to-purple-900 text-white h-full">
          <h2 className="text-5xl font-bold mb-12 text-center">The NHS in Numbers</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-2xl">
              <p className="text-6xl font-bold mb-4">76 years</p>
              <p className="text-2xl">Since NHS founding in 1948</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-2xl">
              <p className="text-6xl font-bold mb-4">54%</p>
              <p className="text-2xl">Greatest source of national pride</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-2xl">
              <p className="text-6xl font-bold mb-4">7.41M</p>
              <p className="text-2xl">Cases on waiting lists</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-2xl">
              <p className="text-6xl font-bold mb-4">571,000</p>
              <p className="text-2xl">Projected staff shortage by 2036</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-2xl">
              <p className="text-6xl font-bold mb-4">21%</p>
              <p className="text-2xl">Public satisfaction (lowest ever)</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-2xl">
              <p className="text-6xl font-bold mb-4">72%</p>
              <p className="text-2xl">Believe NHS crucial to British society</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 10: Conclusion
    {
      type: 'content',
      content: (
        <div className="p-12 bg-gradient-to-br from-blue-900 to-blue-700 text-white h-full flex flex-col justify-center">
          <h2 className="text-5xl font-bold mb-8 text-center">The Future of the NHS</h2>
          <div className="bg-white bg-opacity-10 backdrop-blur p-10 rounded-2xl mb-8">
            <blockquote className="text-4xl italic text-center mb-6">
              "Can the NHS's founding principles survive in the 21st century, or must they be reimagined for modern Britain?"
            </blockquote>
          </div>
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="bg-green-500 bg-opacity-20 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-3">The Pride Remains</h3>
              <p className="text-xl">72% believe everything should be done to maintain the NHS</p>
            </div>
            <div className="bg-orange-500 bg-opacity-20 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-3">The Challenge Ahead</h3>
              <p className="text-xl">Government's 10-Year Health Plan will determine its future</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold">
              The NHS transformed Britain once before.
            </p>
            <p className="text-4xl font-bold mt-4">
              Can Britain transform the NHS in return?
            </p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="w-full h-screen bg-gray-900 flex flex-col">
      <div className="flex-1 relative">
        {slides[currentSlide].content}
      </div>
      
      <div className="bg-gray-800 p-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>
        
        <div className="flex items-center gap-2">
          <span className="text-white text-lg font-semibold">
            Slide {currentSlide + 1} / {slides.length}
          </span>
          <div className="flex gap-1 ml-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-blue-500' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
        
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default NHSPresentation;
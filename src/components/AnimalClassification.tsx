import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Camera, Heart, FileImage, Wifi, WifiOff } from 'lucide-react';

interface AnimalClassificationProps {
  onAnimalTypeSelect?: (type: 'cattle' | 'buffalo') => void;
  onCameraCapture?: () => void;
  onImageUpload?: () => void;
  isOnline?: boolean;
}

export default function AnimalClassification({
  onAnimalTypeSelect = () => {},
  onCameraCapture = () => {},
  onImageUpload = () => {},
  isOnline = true
}: AnimalClassificationProps) {
  const [selectedAnimalType, setSelectedAnimalType] = useState<'cattle' | 'buffalo' | null>(null);
  const [currentStep, setCurrentStep] = useState<'select' | 'capture' | 'analyze'>('select');

  const handleAnimalTypeSelect = (type: 'cattle' | 'buffalo') => {
    setSelectedAnimalType(type);
    setCurrentStep('capture');
    onAnimalTypeSelect(type);
  };

  const handleCameraCapture = () => {
    setCurrentStep('analyze');
    onCameraCapture();
  };

  const handleImageUpload = () => {
    setCurrentStep('analyze');
    onImageUpload();
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Animal Classification System
          </h1>
          <p className="text-gray-600 mb-4">
            AI-powered classification for dairy farming - Rashtriya Gokul Mission
          </p>
          <div className="flex justify-center">
            <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center gap-2">
              {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
              {isOnline ? 'Online' : 'Offline Mode'}
            </Badge>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep === 'select' ? 'bg-primary text-primary-foreground' : 
              currentStep === 'capture' || currentStep === 'analyze' ? 'bg-green-500 text-white' : 'bg-gray-200'
            }`}>
              1
            </div>
            <div className="w-16 h-1 bg-gray-200">
              <div className={`h-full bg-primary transition-all duration-300 ${
                currentStep === 'capture' || currentStep === 'analyze' ? 'w-full' : 'w-0'
              }`} />
            </div>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep === 'capture' ? 'bg-primary text-primary-foreground' : 
              currentStep === 'analyze' ? 'bg-green-500 text-white' : 'bg-gray-200'
            }`}>
              2
            </div>
            <div className="w-16 h-1 bg-gray-200">
              <div className={`h-full bg-primary transition-all duration-300 ${
                currentStep === 'analyze' ? 'w-full' : 'w-0'
              }`} />
            </div>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep === 'analyze' ? 'bg-primary text-primary-foreground' : 'bg-gray-200'
            }`}>
              3
            </div>
          </div>
        </div>

        {/* Step 1: Animal Type Selection */}
        {currentStep === 'select' && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary"
              onClick={() => handleAnimalTypeSelect('cattle')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 bg-blue-100 rounded-full w-fit">
                  <Heart className="w-12 h-12 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Cattle</CardTitle>
                <CardDescription>
                  Classify dairy cattle breeds and evaluate physical traits
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Body measurements analysis</li>
                  <li>• Breed classification</li>
                  <li>• Milk production assessment</li>
                  <li>• Health evaluation</li>
                </ul>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary"
              onClick={() => handleAnimalTypeSelect('buffalo')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 bg-green-100 rounded-full w-fit">
                  <Heart className="w-12 h-12 text-green-600" />
                </div>
                <CardTitle className="text-xl">Buffalo</CardTitle>
                <CardDescription>
                  Classify buffalo breeds and evaluate physical characteristics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Physical trait scoring</li>
                  <li>• Breed identification</li>
                  <li>• Production potential</li>
                  <li>• Conformation analysis</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Image Capture */}
        {currentStep === 'capture' && selectedAnimalType && (
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-xl">
                  Capture {selectedAnimalType.charAt(0).toUpperCase() + selectedAnimalType.slice(1)} Image
                </CardTitle>
                <CardDescription>
                  Take a standardized photo for AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto mb-4 p-6 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                    <Camera className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Position the animal in the frame</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Photography Guidelines:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Ensure good lighting conditions</li>
                    <li>• Position animal sideways for profile view</li>
                    <li>• Keep camera at animal's chest level</li>
                    <li>• Maintain 3-4 meter distance</li>
                    <li>• Ensure animal is standing naturally</li>
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    onClick={handleCameraCapture}
                    className="flex items-center justify-center gap-2"
                    size="lg"
                  >
                    <Camera className="w-5 h-5" />
                    Take Photo
                  </Button>
                  <Button 
                    onClick={handleImageUpload}
                    variant="outline"
                    className="flex items-center justify-center gap-2"
                    size="lg"
                  >
                    <FileImage className="w-5 h-5" />
                    Upload Image
                  </Button>
                </div>

                <Button 
                  onClick={() => setCurrentStep('select')}
                  variant="ghost"
                  className="w-full"
                >
                  Back to Animal Selection
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 3: Analysis (Placeholder) */}
        {currentStep === 'analyze' && (
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Processing Image</CardTitle>
                <CardDescription>
                  AI is analyzing the {selectedAnimalType} image...
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="animate-pulse">
                  <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                  </div>
                </div>
                <p className="text-gray-600">
                  {isOnline ? 'Processing with AI...' : 'Stored locally for later processing'}
                </p>
                <Button 
                  onClick={() => {
                    setCurrentStep('select');
                    setSelectedAnimalType(null);
                  }}
                  variant="outline"
                >
                  Start New Classification
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
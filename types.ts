import React from 'react';

export enum PetType {
  Dog = 'Dog',
  Cat = 'Cat',
}

export enum PlayStyle {
  Chewer = 'Chewer',
  Chaser = 'Chaser',
  Cuddler = 'Cuddler',
  ProblemSolver = 'Problem-Solver',
  Vocal = 'Vocal',
}

export enum ActivityLevel {
  High = 'Super energetic',
  Medium = 'Moderately playful',
  Low = 'Chill & cozy',
}

export enum PetAge {
  Young = 'Puppy/Kitten',
  Adult = 'Adult',
  Senior = 'Senior',
}

export enum EcoFeatures {
  Yes = 'Yes',
  No = 'Doesn\'t matter',
}

export interface QuizAnswers {
  petType: PetType | null;
  playStyle: PlayStyle | null;
  activityLevel: ActivityLevel | null;
  petAge: PetAge | null;
  ecoFeatures: EcoFeatures | null;
}

export interface Question {
  key: keyof QuizAnswers;
  text: string;
  options: (PetType | PlayStyle | ActivityLevel | PetAge | EcoFeatures)[];
  icons?: React.ReactNode[];
}

export interface ToyRecommendation {
  toyName: string;
  description: string;
  imagePrompt: string;
  imageUrl?: string;
}
export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "profile-pic",
    "description": "Professional headshot of a developer",
    "imageUrl": "https://picsum.photos/seed/profolio-user/600/600",
    "imageHint": "professional developer"
  },
  {
    "id": "project-1",
    "description": "E-commerce dashboard interface",
    "imageUrl": "https://picsum.photos/seed/project1/800/600",
    "imageHint": "dashboard ui"
  },
  {
    "id": "project-2",
    "description": "AI-powered mobile application",
    "imageUrl": "https://picsum.photos/seed/project2/800/600",
    "imageHint": "mobile app"
  },
  {
    "id": "project-3",
    "description": "Creative data visualization platform",
    "imageUrl": "https://picsum.photos/seed/project3/800/600",
    "imageHint": "data visualization"
  }
];

export interface Plant {
  id: number;
  name: string;
  species: string | null;
  source: string | null;
  acquiredDate: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: number;
  plantId: number;
  filePath: string;
  thumbnailPath: string | null;
  takenAt: string | null;
  caption: string | null;
  createdAt: string;
}

export interface Video {
  id: number;
  plantId: number;
  filePath: string;
  thumbnailPath: string | null;
  isTimelapse: boolean;
  takenAt: string | null;
  caption: string | null;
  createdAt: string;
}

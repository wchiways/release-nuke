export interface ChangeEntry {
  icon: string;
  text: string;
  color: string;
}

export interface PlatformDownload {
  url: string;
  size: number;
  hash: string;
}

export interface PlatformDownloads {
  windows?: PlatformDownload;
  mac?: PlatformDownload;
  linux?: PlatformDownload;
}

export interface Release {
  id: string;
  hash: string;
  version: string;
  date: string;
  type: string;
  status: "draft" | "published";
  changes: ChangeEntry[];
  downloads: PlatformDownloads;
  downloadStats: {
    windows: number;
    mac: number;
    linux: number;
    total: number;
  };
  createdAt: string;
  updatedAt: string;
}

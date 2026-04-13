import { StaticImageData } from "next/image";

export interface InfrastructureItem {
  id: number;
  image: StaticImageData;
  title: string;
  description: string;
}
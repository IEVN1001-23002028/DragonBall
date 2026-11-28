export interface Planeta {
  name: string;
  image: string;
  description: string;
}

export interface Transformacion {
  id: number;
  name: string;
  image: string;
  ki: string;
}

export interface Personaje {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  originPlanet?: Planeta;          
  transformations?: Transformacion[];
}

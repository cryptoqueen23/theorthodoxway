import categories from './categories.json';
import resourcesData from './resources.json';
export interface Resource {id:string; category:string; title:string; author:string; url:string; description:string; rights:string; kind:string; language:string; sourceChecked:string; image?:string; file?:string}
export const resources:Resource[]=resourcesData;
export {categories};

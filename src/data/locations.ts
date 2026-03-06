export interface Location {
  name: string;
  slug: string;
  description: string;
}

export const locations: Location[] = [
  { name: 'Delta', slug: 'delta', description: 'Serving Ladner, Tsawwassen, and North Delta' },
  { name: 'Surrey', slug: 'surrey', description: 'Serving all Surrey neighborhoods including Cloverdale, Newton, and Fleetwood' },
  { name: 'Langley', slug: 'langley', description: 'Serving Langley City and Township of Langley' },
  { name: 'Mission', slug: 'mission', description: 'Serving Mission and surrounding Fraser Valley areas' },
  { name: 'Richmond', slug: 'richmond', description: 'Serving all Richmond neighborhoods' },
  { name: 'Coquitlam', slug: 'coquitlam', description: 'Serving Coquitlam, Burke Mountain, and surrounding areas' },
  { name: 'Vancouver', slug: 'vancouver', description: 'Serving all Vancouver neighborhoods' },
  { name: 'Abbotsford', slug: 'abbotsford', description: 'Serving Abbotsford and the Central Fraser Valley' },
  { name: 'Port Moody', slug: 'port-moody', description: 'Serving Port Moody and Inlet Centre' },
  { name: 'White Rock', slug: 'white-rock', description: 'Serving White Rock and South Surrey' },
  { name: 'Maple Ridge', slug: 'maple-ridge', description: 'Serving Maple Ridge and Pitt Meadows area' },
  { name: 'Pitt Meadows', slug: 'pitt-meadows', description: 'Serving Pitt Meadows and surrounding communities' },
  { name: 'Port Coquitlam', slug: 'port-coquitlam', description: 'Serving Port Coquitlam and the Tri-Cities' },
  { name: 'West Vancouver', slug: 'west-vancouver', description: 'Serving West Vancouver and the North Shore' },
  { name: 'Metro Vancouver', slug: 'metro-vancouver', description: 'Serving the entire Greater Vancouver Regional District' },
  { name: 'New Westminster', slug: 'new-westminster', description: 'Serving New Westminster and Queensborough' },
  { name: 'North Vancouver', slug: 'north-vancouver', description: 'Serving North Vancouver City and District' },
  { name: 'Walnut Grove', slug: 'walnut-grove', description: 'Serving Walnut Grove and Fort Langley area' },
  { name: 'East Vancouver', slug: 'east-vancouver', description: 'Serving Commercial Drive, Hastings-Sunrise, and Grandview-Woodland' },
  { name: 'South Vancouver', slug: 'south-vancouver', description: 'Serving Marpole, Sunset, and Victoria-Fraserview' },
];

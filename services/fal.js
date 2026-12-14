import data from '@/assets/index.json';

export function getRandomSlug (){
    return data[Math.floor(Math.random()* data.length)].slug
}

export function getFalBySlug( slug ){
    return data.find(item => item.slug === slug)
}
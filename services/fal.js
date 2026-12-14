import data from '@/assets/index.json';

export function getRandomFal(){

    const randomNumber = Math.floor(Math.random()* data.length)
    return data[randomNumber];
}

export function getFalBySlug({ slug }){
    return data.find(item => item.slug === slug || getRandomFal())
}
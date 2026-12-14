import data from '@/assets/index.json';

export function RandomIndex (){
    return Math.floor(Math.random()* data.length)
}

export function getRandomFal(){

    const randomNumber = RandomIndex();
    return data[randomNumber];
}

export function getFalBySlug({ slug }){
    return data.find(item => item.slug === slug || getRandomFal())
}
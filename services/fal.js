import data from '@/assets/index.json';

export function getRandomFal (){

    const dataLength = data.length;

    const randomNumber = Math.floor(Math.random()* dataLength)

    return data[randomNumber];
}
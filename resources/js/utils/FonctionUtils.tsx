import dayjs from "dayjs";
import {getDayOfYear , getDay , getDate , getMonth , getYear , getHours  , getMinutes} from 'date-fns'
import { JOURS_SEMAINE , MOIS_ANNEE } from "@/constants/ListeConstants";

const formatDate_2 = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

export const truncate = (str:string, len:number) =>
  str?.length
    ? str.length <= len
      ? `${str.slice(0, len)}`
      : `${str.slice(0, len)}...`
    : null;

export const formatNumWithCommas = (num:string) => {
  return num !== ""
    ? num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    : "";
};

export const formatIndexToDouble = (num:string) => {
  return num.toString().length === 1 ? `0${num}` : num.toString();
};

export function formatTime(seconds:number) {
  if (seconds < 0) {
    return "Invalid time";
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  let timeString = "";
  if (hours > 0) {
    timeString += hours + " hrs ";
  }
  if (minutes > 0) {
    timeString += minutes + " mins ";
  }
  if (remainingSeconds > 0) {
    timeString += remainingSeconds + " secs";
  }

  return timeString.trim();
}

export const formatDuration = (seconds:number) => {
  if (isNaN(seconds) || seconds < 0) {
    return "Invalid input";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  const formattedSeconds =
    remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds;

  return `${formattedMinutes}:${formattedSeconds}`;
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export function formatDateString(date:string) {
  return dayjs(date).format("YYYY-MM-DD");
}

export function formatDatetimeString(date:string){
  return dayjs(date).format("YYYY-MM-DDThh:mm")
}
export function formatTimeString(date:string){
  return dayjs(date).format("hh:mm")
}
export function formatFrenchDate(date:string){
  return dayjs(date).format("DD/MM/YYYY");
}

export function formatAnneescolaire(datedebut:string, datefin:string){
  const anneedebut=getYear(datedebut)
  const anneefin=getYear(datefin)
   return ` ${anneedebut} - ${anneefin} `

}

export function formatFrenchDateEclate(date:string){
  const datejour=getDate(date);
  const numerojoursemaine=getDay(date)
  const numeromoisannee=getMonth(date)
  const dateannee=getYear(date)
  let heurejour=getHours(date)
  let heurejourTampon=heurejour-2

  
  return `${JOURS_SEMAINE[numerojoursemaine]} ${datejour} ${MOIS_ANNEE[numeromoisannee]} ${dateannee} `
}

export function formatFrenchDatetimeEclate(date:string){
  const datejour=getDate(date);
  const numerojoursemaine=getDay(date)
  const numeromoisannee=getMonth(date)
  const dateannee=getYear(date)
  let heures=getHours(date)
  let minutes=getMinutes(date)

  let minutesString=''
  if (minutes==0) {
    minutesString='00'
  }else if(minutes==1){
    minutesString='01'
  }else if(minutes==2){
    minutesString='02'
  }else if(minutes==3){
    minutesString='03'
  }else if(minutes==4){
    minutesString='04'
  }else if(minutes==5){
    minutesString='05'
  }else if(minutes==6){
    minutesString='06'
  }else if(minutes==7){
    minutesString='07'
  }else if(minutes==8){
    minutesString='08'
  }else if(minutes==9){
    minutesString='09'
  }

  let heurejourTampon=heures-2

  let heurejourString=''
  if (heurejourTampon==0) {
    heurejourString='00'
  }else if (heurejourTampon==-1) {
    heurejourString='23'
  }else if(heurejourTampon==0){
    heurejourString='00'
  }else if(heurejourTampon==1){
    heurejourString='01'
  }else if(heurejourTampon==2){
    heurejourString='02'
  }else if(heurejourTampon==3){
    heurejourString='03'
  }else if(heurejourTampon==4){
    heurejourString='04'
  }else if(heurejourTampon==5){
    heurejourString='05'
  }else if(heurejourTampon==6){
    heurejourString='06'
  }else if(heurejourTampon==7){
    heurejourString='07'
  }else if(heurejourTampon==8){
    heurejourString='08'
  }else if(heurejourTampon==9){
    heurejourString='09'
  }

  
  return `${JOURS_SEMAINE[numerojoursemaine]} ${datejour} ${MOIS_ANNEE[numeromoisannee]} ${dateannee} , ${heurejourString}:${minutesString} `
}

export function formatFrenchDateSansheure(date:string){
  const datejour=getDate(date);
  const numerojoursemaine=getDay(date)
  const numeromoisannee=getMonth(date)
  const dateannee=getYear(date)
  let heurejour=getHours(date)
  let heurejourTampon=heurejour-2

  let heurejourString=''
  if (heurejourTampon==0) {
    heurejourString='00'
  }else if (heurejourTampon==-1) {
    heurejourString='23'
  }else if(heurejourTampon==0){
    heurejourString='00'
  }else if(heurejourTampon==1){
    heurejourString='01'
  }else if(heurejourTampon==2){
    heurejourString='02'
  }else if(heurejourTampon==3){
    heurejourString='03'
  }else if(heurejourTampon==4){
    heurejourString='04'
  }else if(heurejourTampon==5){
    heurejourString='05'
  }else if(heurejourTampon==6){
    heurejourString='06'
  }else if(heurejourTampon==7){
    heurejourString='07'
  }else if(heurejourTampon==8){
    heurejourString='08'
  }else if(heurejourTampon==9){
    heurejourString='09'
  }
  
  return `${JOURS_SEMAINE[numerojoursemaine]} ${datejour} ${MOIS_ANNEE[numeromoisannee]} ${dateannee} `
}

export function formatFrenchDateSansheureAnnee(date:string){
  const datejour=getDate(date);
  const numerojoursemaine=getDay(date)
  const numeromoisannee=getMonth(date)
  const dateannee=getYear(date)
  let heurejour=getHours(date)
  let heurejourTampon=heurejour-2

  let heurejourString=''
  if (heurejourTampon==0) {
    heurejourString='00'
  }else if (heurejourTampon==-1) {
    heurejourString='23'
  }else if(heurejourTampon==0){
    heurejourString='00'
  }else if(heurejourTampon==1){
    heurejourString='01'
  }else if(heurejourTampon==2){
    heurejourString='02'
  }else if(heurejourTampon==3){
    heurejourString='03'
  }else if(heurejourTampon==4){
    heurejourString='04'
  }else if(heurejourTampon==5){
    heurejourString='05'
  }else if(heurejourTampon==6){
    heurejourString='06'
  }else if(heurejourTampon==7){
    heurejourString='07'
  }else if(heurejourTampon==8){
    heurejourString='08'
  }else if(heurejourTampon==9){
    heurejourString='09'
  }
  
  return `${JOURS_SEMAINE[numerojoursemaine]} ${datejour} ${MOIS_ANNEE[numeromoisannee]}`
}

export function formatAnneeDate(datedebut:string,datefin:string){
  const dateanneedebut=getYear(datedebut)
  const dateanneefin=getYear(datefin)
  return `${dateanneedebut} - ${dateanneefin}`
}

export function formatHeureDate(date:string){
  const datejour=getDate(date);
  const numerojoursemaine=getDay(date)
  const numeromoisannee=getMonth(date)
  const dateannee=getYear(date)
  let heurejour=getHours(date)
  let heurejourTampon=heurejour-2

  let heurejourString=''
  if (heurejourTampon==0) {
    heurejourString='00'
  }else if (heurejourTampon==-1) {
    heurejourString='23'
  }else if(heurejourTampon==0){
    heurejourString='00'
  }else if(heurejourTampon==1){
    heurejourString='01'
  }else if(heurejourTampon==2){
    heurejourString='02'
  }else if(heurejourTampon==3){
    heurejourString='03'
  }else if(heurejourTampon==4){
    heurejourString='04'
  }else if(heurejourTampon==5){
    heurejourString='05'
  }else if(heurejourTampon==6){
    heurejourString='06'
  }else if(heurejourTampon==7){
    heurejourString='07'
  }else if(heurejourTampon==8){
    heurejourString='08'
  }else if(heurejourTampon==9){
    heurejourString='09'
  }
  const minutesheure=getMinutes(date)
  let minutesheureString=''
  if (minutesheure==0) {
    minutesheureString='00'
  }else if(minutesheure==1){
    minutesheureString='01'
  }else if(minutesheure==2){
    minutesheureString='02'
  }else if(minutesheure==3){
    minutesheureString='03'
  }else if(minutesheure==4){
    minutesheureString='04'
  }else if(minutesheure==5){
    minutesheureString='05'
  }else if(minutesheure==6){
    minutesheureString='06'
  }else if(minutesheure==7){
    minutesheureString='07'
  }else if(minutesheure==8){
    minutesheureString='08'
  }else if(minutesheure==9){
    minutesheureString='09'
  }else{
    minutesheureString=minutesheure.toString()
  }
  
  return `${heurejourString}:${minutesheureString}`
}


export function formatNumberWithCommas(number:number) {
  if (typeof number !== "number") {
    throw new Error("Input must be a number");
  }

  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const floatToTime = (floatTime:number) => {
  const num = floatTime.toFixed(2);
  if (!(typeof floatTime !== "number" || isNaN(floatTime))) {
    const [minutes, seconds] = num.toString().split(".");
    return `${minutes}:${seconds?.slice(0, 2) || "00"}`;
  } else {
    return "0:00";
  }
};

//export const isNumber = (value:string) => {
//  return !isNaN(parseFloat(value)) && isFinite(value);
//};
/*
const generateRandomNumbers = (count, min, max) => {
  if (isNumber(count) && isNumber(min) && isNumber(max)) {
    const numbers = Array.from(
      { length: max - min + 1 },
      (_, index) => index + min
    );

    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    return numbers.slice(0, count);
  }

  return [];
};

export const getRandomList = (arr, count, min, max) => {
  const randomNums = generateRandomNumbers(count, min, max);

  return arr?.length
    ? arr?.filter((_, index) => randomNums.includes(index + 1))
    : [];
};

export const getFormatData = (arr, image_alt) => {
  return arr?.length
    ? arr?.map((item, index) => {
        return {
          index: index,
          id: item?.id,
          image:
            item?.picture_big ||
            item?.cover_big ||
            item?.album?.cover_big ||
            image_alt,
          name: item?.title || item?.name,
          desc:
            item?.artist?.name ||
            item?.description ||
            item?.details?.description,

          albumId: item?.album?.id,
          albumTitle: item?.album?.title,
          artistId: item?.artist?.id,
          artistName: item?.artist?.name,
          genres: item?.genres,
          type: item?.type,
          duration: item?.duration,
          releaseDate: item?.release_date || item?.creation_date,
          contributors: item?.contributors,
          tracksNo: item?.track_total || item?.nb_tracks,
          albumsNo: item?.nb_album || item?.details?.nb_album,
          fansNo: item?.nb_fan || item?.fans || item?.details?.nb_fan,
          audioSrc: item?.preview,
          tracks: item?.tracks,
          details: item?.details,
        };
      })
    : [];
};

export const pluralize = (word, count) => {
  const wordsList = {
    track: "tracks",
    album: "albums",
    fan: "fans",
  };

  return count > 1 ? wordsList[word] : word;
};

export const fileBlob = (files) => {
  if (files?.[0]) {
    return {
      blobName: files[0]?.name,
      blobUrl: URL.createObjectURL(files[0]),
    };
  } else {
    return {};
  }
};

export const getTimeOfDay = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return "Good Morning";
  } else if (hour >= 12 && hour < 18) {
    return "Good Afternoon";
  } else {
    return "Good Evening";
  }
};

export const uniqueObjectArray = (arrayOfObjects) =>
  arrayOfObjects.filter(
    (obj, index, self) =>
      index === self.findIndex((o) => Object.keys(o)[0] === Object.keys(obj)[0])
  );

export const elementInArray = (array, ele) =>
  array.some((obj) => Object.keys(obj)[0] === Object.keys(ele)[0]);
*/

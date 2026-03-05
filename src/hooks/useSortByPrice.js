export default function useSortByPrice(data,order){

  const sorted = [...data];

  if(order === "low"){
    sorted.sort((a,b)=>a.price - b.price);
  }

  if(order === "high"){
    sorted.sort((a,b)=>b.price - a.price);
  }

  return sorted;

}
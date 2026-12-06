let numbers: number[] = [1, 3, 3, 2, 4, 5, 5];
let mapCount = new Map<number, number>();
for (let num of numbers) {
    if (mapCount.has(num)) {

        mapCount.set(num, (mapCount.get(num) ?? 0) + 1);

    }
    else {
        mapCount.set(num, 1);
    }
}
for(let [num1,count] of mapCount)
{
    if(count > 1)
    {
        console.log(num1+':'+count);
    }
    
}
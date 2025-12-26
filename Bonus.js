function majorityElement(arr){
    let majorEle = 0;
    count = 0;
    for(let i = 0; i < arr.length; i++){
        if(count == 0){
            majorEle = arr[i];
            count++;
        }
        else if(arr[i] == majorEle){
            count++;
        } 
        else{
            count--;
        }
    }
    return majorEle;
    
}
let arr = [2,2,1,1,1,2,2]
console.log(majorityElement(arr))

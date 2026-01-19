function fibonacci(n)
{
    var arr=[0,1];
    var a=0;
    var b=1;
    var c;
    if(n===1)
        console.log([0]);
    else if(n===2)
        console.log(arr);
    else
    {    
        for(var i=0;i<n-2;i++)
            {
                c=a+b;
                a=b;
                b=c;
                arr.push(c);
            }
        console.log(arr);
    }
}
fibonacci(6);
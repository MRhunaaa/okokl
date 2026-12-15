function frame(n){
 fr=n;t=n/60;c=art.getContext('2d');init();seed(11)
 if(n<450)station()
 else if(n<1164)date()
 else if(n<1404)garden()
 else family()
}

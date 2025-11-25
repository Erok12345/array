



let array = ["1", "2", "3", "4"];


console.log(array);



if (confirm("Убрать элемент с конца аррая?")) {
    let DEL = array.pop();
    alert(`В аррай осталось ${array.length} элементов.`)
} else {
    alert(`В аррай сейчас ${array.length} элементов.`)
}
console.log(array);




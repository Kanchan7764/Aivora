export function checkHeading(str){
    return /^(\*)(\*)(.*)\*$/.test(str)   //check rejex
}

export function replaceHeadingStart(str){
    return str.replace(/^(\*)(\*)|(\*)$/g,'')   
}
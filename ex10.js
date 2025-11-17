function formatMessage(msg, formatter) {
    return formatter(msg);
}


console.log(formatMessage('teste', str => str.toUpperCase()));
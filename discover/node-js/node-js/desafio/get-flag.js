function GetFlagValue(name, greeting) {
    const name_index = process.argv.indexOf(name) + 1;
    const greeting_index = process.argv.indexOf(greeting) + 1;

    const name_flag = process.argv[name_index];
    const greeting_flag = process.argv[greeting_index];

    return `${name_flag} - ${greeting_flag}`;
}

module.exports = GetFlagValue
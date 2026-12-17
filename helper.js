export const percent = new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export const decimal = new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});


export function isValidUuid(uuid) {
    if (uuid.length != 36) {
        return false;
    }
    
    if (!/^[a-zA-z0-9-]+$/.test(uuid)) {
        return false;
    }
    
    const parts = uuid.split("-");
    
    if (parts.length != 5) {
        return false;
    }
    
    const lengths = [8, 4, 4, 4, 12];
    
    for (let i = 0; i < lengths.length; i++) {
        if (parts[i].length != lengths[i]) {
            return false;
        }
    }
    
    return true;
}


export function rankImage(rank) {
    let rankImage = "rank5000";
    
    if (rank <= 1) {
        rankImage = "rank1";
    } else if (rank <= 10) {
        rankImage = "rank10";
    } else if (rank <= 50) {
        rankImage = "rank50";
    } else if (rank <= 100) {
        rankImage = "rank100";
    } else if (rank <= 1000) {
        rankImage = "rank1000";
    } else if (rank <= 5000) {
        rankImage = "rank5000";
    }
    
    return rankImage;
}


export function countryToFlagEmoji(code) {
    code = code.toUpperCase();
    
    const offset = 127397;
    return [...code].map((character) => String.fromCodePoint(character.charCodeAt() + offset)).join("");
}


export function setUrlParameter(parameter, value) {
    const url = new URL(window.location.href);
    url.searchParams.set(parameter, value);
    window.history.replaceState({}, "", url);
}


export function restrictInput(input) {
    const value = parseInt(input.value);
    const max = parseInt(input.max);
    const min = parseInt(input.min);
    
    if (input.value == "") {
        input.value = min;
    }
    
    if (value > max) {
        input.value = max;
    }
    
    if (value < min) {
        input.value = min;
    }
}
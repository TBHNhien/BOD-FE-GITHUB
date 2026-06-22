const ANON_KEY = 'cdp_anon_id'
const SESSION_KEY = 'cdp_session_id'

export const getOrCreateAnonymousId = (): string => {
    if(typeof window === 'undefined')
        return;
    let id = localStorage.getItem(ANON_KEY)
    
    if(!id){
        id = crypto.randomUUID();
        localStorage.setItem(ANON_KEY, id)
    }

    return id
}

export const getOrCreateSessionId = (): string => {
    if(typeof window === 'undefined')
        return '';

    let id = localStorage.getItem(SESSION_KEY)

    if(!id){
        id = crypto.randomUUID()
        sessionStorage.setItem(SESSION_KEY, id)
    }

    return id;
}
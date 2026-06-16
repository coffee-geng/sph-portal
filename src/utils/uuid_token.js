import {v4 as uuidv4} from 'uuid'

//获取游客临时身份ID
export const getGuestID = () =>{
    let uuid_token = localStorage.getItem('GuestId')
    if (!uuid_token){
        uuid_token = uuidv4()
        localStorage.setItem('GuestId', uuid_token)
    }
    return uuid_token
}
import {Client ,Account, ID} from 'appwrite'
import conf from '../conf/conf.js'
export class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteurl)
        .setProject(conf.appwriteprojectid)
        this.account = new Account(this.client)
    }

    //create new user account (SignUp)
    async createAccount({email, password, name}){
        try{

            const userAccount = await this.account.create( ID.unique(), email, password, name)
            if(userAccount){
                //call login Method -> direct signUp after creating the account
                return this.login(email, password)
            }else{
                return userAccount;
            }

        }catch(err){{
            throw err;
        }}
    }

    //login User account
    async login({email, password}){
        try {
            return await this.account.createEmailPasswordSession(email, password );
        }catch(err){
            return err
        }
    }

    //getCurrentUser account
    async getCurrentUser(){
        try{
            return await this.account.getSession()
        }catch(err){
            return err
        }
    }

    //LogOut user Account
    async logout(){
        try{
            return await this.account.deleteSessions()
            //deleteSessions will logout from all devices
        }catch(err){
            return err
        }
        return null;
    }
} 

const authServices = new AuthService() ;

export default authServices;
import {Client, Databases , Storage, ID,Query } from 'appwrite';
import conf from '../conf/conf.js'
export class Service{
    client = new Client();
    databases;
    bucket;


    //when object will create ,itwill automatically called and setup connection with the appwrite
    constructor() {
        this.client
        .setEndpoint(conf.appwriteurl)
        .setProject(conf.appwriteprojectid)
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
        // console.log(this.client)
    }

    //creating new post
    async createPost({user, slug, title, content, featuredImage, status}){
        try{
            return await this.databases.createDocument(
                conf.appwritedatabaseid,
                conf.appwritecollectionid,
                slug,
                {
                    user,
                    title,
                    content,
                    featuredImage,
                    status
                }
            )
        }catch(error){
            console.log("Appwrite :: CreatePost error ::" ,error)
        }
    }

    //update post
    async updatePost( slug, {user, title, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwritedatabaseid,
                conf.appwritecollectionid,
                slug,
                {
                    user,
                    title,
                    content,
                    featuredImage,
                    status
                }
            )
        } catch (error) {
            console.log('Appwrite :: Update Post ERROR', error)
        }
    }

    //delete Post
    async deletePost(slug){
        try {
            this.databases.deleteDocument(
            conf.appwritedatabaseid,
            conf.appwritecollectionid,
            slug
        )
        } catch (error) {
            console.log('Appwrite :: Update Post ERROR', error)
        }
    }

    //get Post
     async getPost(slug){
        try {
            return this.databases.getDocument(
            conf.appwritedatabaseid,
            conf.appwritecollectionid,
            slug
        )
        } catch (error) {
            console.log('Appwrite :: GetPost ERROR', error)
            return false
        }
    }

    //get post list or all posts
    //Queries -> queries are use to apply some conditions while usung the appwrite methods
    //here we will get only those posts which have status as active
    //while applying the queries keys(status) must be present in indexes of appwrite
    async getPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwritedatabaseid,
                conf.appwritecollectionid,
                queries
                //here we can also pass multiple parameters like limit on posts, etc
            )            
        } catch (error) {
            console.log("Apppwrite Service :: GetPostList Error", error)
        }
    }


    //upload file
    async uploadFile(){
        try {
            return await this.bucket.createFile(
                conf.appwritebucketid,
                ID.unique,
                file
            )
        } catch (error) {
            console.log("Appwrite service : uploadFile ERROR", error)
        }
    }

    //delete File 
    async deleteFile(fileId){
        try {
            await this.buckeet.deleteFile(
                conf.appwritebucketid,
                fileId
            )
        } catch (error) {
            console.log("Appwrite Service :: deleteFile ERROR",error);
        }
    }

    //preview File -> it do not return any promise , hence we are not giving async
    getFilePreview(fileId){
        try {
            return this.bucket(
                    conf.appwritebucketid,
                    fileId
                    // 0, // width (optional)
                    // 0, // height (optional)
                    // ImageGravity.Center, // gravity (optional)
                    // -1, // quality (optional)
                    // 0, // borderWidth (optional)
                    // '', // borderColor (optional)
                    // 0, // borderRadius (optional)
                    // 0, // opacity (optional)
                    // -360, // rotation (optional)
                    // '', // background (optional)
                    // ImageFormat.Jpg, // output (optional)
                    // '<TOKEN>' // token (optional)
            )
        } catch (error) {
            console.log("Appwrite Service :: deleteFile ERROR",error);
        }
    }



}

const appwriteService = new Service();
export default appwriteService;
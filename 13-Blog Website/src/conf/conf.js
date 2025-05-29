const appwrite = {
    appwriteprojectid : String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteurl : String(import.meta.env.VITE_APPWRITE_URL),
    appwritedatabaseid : String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwritecollectionid : String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwritebucketid : String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
}
export default appwrite;
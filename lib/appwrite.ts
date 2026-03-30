import { Client, Account, Databases, Storage, Functions } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1";
const project = process.env.NEXT_PUBLIC_APPWRITE_PROJECT || "";

class AppwriteService {
  client: Client;
  account: Account;
  databases: Databases;
  storage: Storage;
  functions: Functions;

  constructor() {
    this.client = new Client()
      .setEndpoint(endpoint)
      .setProject(project);
    
    this.account = new Account(this.client);
    this.databases = new Databases(this.client);
    this.storage = new Storage(this.client);
    this.functions = new Functions(this.client);
  }

  // Auth Methods
  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.error("Get current user error:", error);
      return null;
    }
  }

  async createEmailSession(email: string, password: string) {
    try {
      // Appwrite v16+ uses createEmailSession
      return await (this.account as any).createEmailSession(email, password);
    } catch (error) {
      console.error("Create email session error:", error);
      throw error;
    }
  }

  async createAccount(email: string, password: string, name: string) {
    try {
      return await this.account.create("unique()", email, password, name);
    } catch (error) {
      console.error("Create account error:", error);
      throw error;
    }
  }

  async logout() {
    try {
      await this.account.deleteSession("current");
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  }

  async getAccount() {
    try {
      return await this.account.get();
    } catch (error) {
      console.error("Get account error:", error);
      return null;
    }
  }
}

export const appwrite = new AppwriteService();

export const APPWRITE_CONFIG = {
  databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "tolti-labs",
  usersCollectionId: "users",
  roomsCollectionId: "rooms",
  roomUsersCollectionId: "room_users",
  timeEntriesCollectionId: "time_entries",
  seminarsCollectionId: "seminars",
  wellnessSessionsCollectionId: "wellness_sessions",
  gamingSessionsCollectionId: "gaming_sessions",
  
  // Storage buckets
  avatarsBucketId: "avatars",
  backgroundsBucketId: "backgrounds",
  recordingsBucketId: "recordings",
} as const;

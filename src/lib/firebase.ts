import { initializeApp, getApp, getApps } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  onAuthStateChanged,
  User
} from "firebase/auth";
import { 
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  limit, 
  where,
  writeBatch
} from "firebase/firestore";
import { SavingsGroup, UserProfile, Notification, Backup } from "../types";
import { INITIAL_SAVINGS_GROUPS } from "../data/initialData";
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

// Initialize Firestore with high-performance multi-tab offline caching
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
});

// Helper: Seed initial data if DB is empty, or clean up duplicates if they exist
export async function seedInitialDataIfEmpty() {
  try {
    const groupsRef = collection(db, "savingsGroups");
    const snapshot = await getDocs(groupsRef);
    
    if (snapshot.empty) {
      console.log("Firestore 'savingsGroups' is empty. Seeding initial data with deterministic IDs...");
      const batch = writeBatch(db);
      const groupsToSeed = INITIAL_SAVINGS_GROUPS;
      
      groupsToSeed.forEach((group, index) => {
        const docId = `group_${index}`;
        const docRef = doc(groupsRef, docId);
        batch.set(docRef, {
          ...group,
          id: docId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          updatedBy: "System",
          updatedByName: "ระบบอัตโนมัติ"
        });
      });
      
      await batch.commit();
      console.log(`Successfully seeded ${groupsToSeed.length} savings groups into Firestore.`);
      
      // Also add an initial notification
      await addDoc(collection(db, "notifications"), {
        groupId: "system",
        groupName: "ระบบออมทรัพย์",
        oldStatus: "",
        newStatus: "เริ่มต้นระบบ",
        timestamp: new Date().toISOString(),
        userId: "system",
        userName: "ระบบอัตโนมัติ",
        read: false
      });
    } else {
      // If the database is not empty, run a cleanup routine to check for and remove duplicate documents.
      // Duplicates are identified as having the same district, subdistrict, moo, and name.
      console.log("Firestore contains existing data. Checking for duplicate records to clean up...");
      const seenKeys = new Set<string>();
      const docsToDelete: string[] = [];
      const allDocs: { id: string; key: string }[] = [];
      
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as SavingsGroup;
        const uniqueKey = `${data.district || ""}-${data.subdistrict || ""}-${data.moo || ""}-${data.name || ""}`;
        allDocs.push({ id: docSnap.id, key: uniqueKey });
      });
      
      for (const item of allDocs) {
        if (seenKeys.has(item.key)) {
          docsToDelete.push(item.id);
        } else {
          seenKeys.add(item.key);
        }
      }
      
      if (docsToDelete.length > 0) {
        console.log(`Found ${docsToDelete.length} duplicate records in Firestore. Starting deletion...`);
        // Deleting in batches of 100 to stay well under Firestore transaction limit
        let currentBatch = writeBatch(db);
        let count = 0;
        
        for (const docId of docsToDelete) {
          currentBatch.delete(doc(groupsRef, docId));
          count++;
          if (count % 100 === 0) {
            await currentBatch.commit();
            currentBatch = writeBatch(db);
          }
        }
        
        if (count % 100 !== 0) {
          await currentBatch.commit();
        }
        console.log(`Successfully cleaned up ${docsToDelete.length} duplicate documents from Firestore.`);
      } else {
        console.log("No duplicate records found in Firestore. Database is perfectly clean.");
      }
    }
  } catch (error) {
    console.error("Error seeding or cleaning up initial data:", error);
  }
}

// User Profile Helpers
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error("Error getting user profile:", error);
    return null;
  }
}

export async function createUserProfile(uid: string, profile: Partial<UserProfile>): Promise<UserProfile> {
  const defaultProfile: UserProfile = {
    uid,
    email: profile.email || "",
    displayName: profile.displayName || "ผู้ใช้ทั่วไป",
    role: profile.role || "Editor", // default to Editor so they can try editing features
    displayMode: "table",
    theme: "light",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  await setDoc(doc(db, "users", uid), defaultProfile);
  return defaultProfile;
}

export async function updateUserProfileInDb(uid: string, updates: Partial<UserProfile>): Promise<void> {
  const docRef = doc(db, "users", uid);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: new Date().toISOString()
  });
}

// Savings Groups CRUD
export async function getSavingsGroupsFromDb(): Promise<SavingsGroup[]> {
  try {
    const groupsRef = collection(db, "savingsGroups");
    const snapshot = await getDocs(groupsRef);
    const groups: SavingsGroup[] = [];
    snapshot.forEach((doc) => {
      groups.push({ id: doc.id, ...doc.data() } as SavingsGroup);
    });
    return groups;
  } catch (error) {
    console.error("Error fetching savings groups:", error);
    // Return initial data as fallback if offline or db error
    return INITIAL_SAVINGS_GROUPS.map((g, index) => ({ id: `fallback-${index}`, ...g }));
  }
}

export async function addSavingsGroupToDb(group: Omit<SavingsGroup, "id">, userId: string, userName: string): Promise<SavingsGroup> {
  const groupsRef = collection(db, "savingsGroups");
  const docRef = await addDoc(groupsRef, {
    ...group,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    updatedBy: userId,
    updatedByName: userName
  });
  
  const newGroup: SavingsGroup = {
    id: docRef.id,
    ...group,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    updatedBy: userId,
    updatedByName: userName
  };
  
  // Create notification
  await createNotificationInDb({
    groupId: docRef.id,
    groupName: group.name,
    oldStatus: "ยังไม่มี",
    newStatus: group.status,
    userId,
    userName
  });

  return newGroup;
}

export async function updateSavingsGroupInDb(
  id: string, 
  updates: Partial<SavingsGroup>, 
  oldStatus: string,
  userId: string, 
  userName: string
): Promise<void> {
  const docRef = doc(db, "savingsGroups", id);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
    updatedBy: userId,
    updatedByName: userName
  });
  
  // If status changed, trigger notification
  if (updates.status && updates.status !== oldStatus) {
    await createNotificationInDb({
      groupId: id,
      groupName: updates.name || "กลุ่มออมทรัพย์",
      oldStatus: oldStatus,
      newStatus: updates.status,
      userId,
      userName
    });
  }
}

export async function deleteSavingsGroupFromDb(id: string, groupName: string, userId: string, userName: string): Promise<void> {
  const docRef = doc(db, "savingsGroups", id);
  await deleteDoc(docRef);
  
  // Notification for group deletion
  await createNotificationInDb({
    groupId: id,
    groupName: groupName,
    oldStatus: "ดำเนินการปกติ",
    newStatus: "ลบกลุ่ม",
    userId,
    userName
  });
}

// Notifications Helpers
export async function createNotificationInDb(notif: {
  groupId: string;
  groupName: string;
  oldStatus: string;
  newStatus: string;
  userId: string;
  userName: string;
}): Promise<void> {
  try {
    const notifRef = collection(db, "notifications");
    await addDoc(notifRef, {
      ...notif,
      timestamp: new Date().toISOString(),
      read: false
    });
  } catch (error) {
    console.error("Error creating notification:", error);
  }
}

export async function getNotificationsFromDb(): Promise<Notification[]> {
  try {
    const notifRef = collection(db, "notifications");
    const q = query(notifRef, orderBy("timestamp", "desc"), limit(50));
    const snapshot = await getDocs(q);
    const notifications: Notification[] = [];
    snapshot.forEach((doc) => {
      notifications.push({ id: doc.id, ...doc.data() } as Notification);
    });
    return notifications;
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return [];
  }
}

export async function markNotificationAsReadInDb(id: string): Promise<void> {
  try {
    const docRef = doc(db, "notifications", id);
    await updateDoc(docRef, { read: true });
  } catch (error) {
    console.error("Error marking notification as read:", error);
  }
}

// Backup Helpers (Cloud Backup log)
export async function getBackupsFromDb(): Promise<Backup[]> {
  try {
    const backupRef = collection(db, "backups");
    const q = query(backupRef, orderBy("createdAt", "desc"), limit(20));
    const snapshot = await getDocs(q);
    const backups: Backup[] = [];
    snapshot.forEach((doc) => {
      backups.push({ id: doc.id, ...doc.data() } as Backup);
    });
    return backups;
  } catch (error) {
    console.error("Error fetching backups:", error);
    return [];
  }
}

export async function createBackupInDb(
  recordCount: number, 
  type: "auto" | "manual", 
  userId: string, 
  userName: string
): Promise<Backup> {
  const backupRef = collection(db, "backups");
  const backupData = {
    createdAt: new Date().toISOString(),
    recordCount,
    type,
    createdBy: userId,
    createdByName: userName
  };
  const docRef = await addDoc(backupRef, backupData);
  return { id: docRef.id, ...backupData };
}

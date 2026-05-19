import { useEffect, useMemo, useState } from "react";
import { AppContext } from "./appContext";
import {
  adminCounsellingRecords,
  adminCredentials,
  adminMessages,
  adminPayments,
  adminStudents,
  colleges,
  mockCounsellingEntries,
  mockUser,
} from "../utils/mockData";

export const AppProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(mockUser);
  const [collegeData] = useState(colleges);
  const [counsellingEntries, setCounsellingEntries] = useState(
    mockCounsellingEntries,
  );
  const [notification, setNotification] = useState("Payment Successful");

  const [adminUser, setAdminUser] = useState(null);
  const [adminStudentsData] = useState(adminStudents);
  const [adminCollegesData, setAdminCollegesData] = useState(colleges);
  const [adminCounsellingData] = useState(adminCounsellingRecords);
  const [adminPaymentsData] = useState(adminPayments);
  const [adminMessagesData, setAdminMessagesData] = useState(adminMessages);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 700);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!notification) {
      return undefined;
    }

    const timer = window.setTimeout(() => setNotification(""), 4000);

    return () => window.clearTimeout(timer);
  }, [notification]);

  const registerUser = ({ name, email }) => {
    setUser({
      name,
      email,
      phone: mockUser.phone,
      role: "Student",
    });
    setNotification("Registration completed successfully");
  };

  const loginUser = ({ email }) => {
    setUser((currentUser) => ({
      ...currentUser,
      email,
      name: currentUser?.name || email.split("@")[0],
      role: "Student",
    }));
    setNotification("Login successful");
  };

  const loginAdmin = ({ email, password }) => {
    const isValid =
      email.toLowerCase() === adminCredentials.email.toLowerCase() &&
      password === adminCredentials.password;

    if (!isValid) {
      return { ok: false, message: "Invalid admin credentials." };
    }

    setAdminUser({
      name: "Admin",
      email: adminCredentials.email,
      role: "Admin",
    });
    setNotification("Welcome back, Admin");
    return { ok: true };
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    setNotification("Admin logged out");
  };

  const addCounsellingEntry = ({
    collegeName,
    category,
    rank,
    paymentStatus,
  }) => {
    setCounsellingEntries((currentEntries) => [
      {
        id: Date.now(),
        collegeName,
        category,
        rank,
        paymentStatus,
      },
      ...currentEntries,
    ]);
  };

  const addAdminCollege = (payload) => {
    setAdminCollegesData((current) => [
      {
        id: Date.now(),
        ...payload,
      },
      ...current,
    ]);
  };

  const updateAdminCollege = (id, payload) => {
    setAdminCollegesData((current) =>
      current.map((collegeItem) =>
        collegeItem.id === id ? { ...collegeItem, ...payload } : collegeItem,
      ),
    );
  };

  const deleteAdminCollege = (id) => {
    setAdminCollegesData((current) =>
      current.filter((collegeItem) => collegeItem.id !== id),
    );
  };

  const addAdminMessage = ({ title, message }) => {
    const createdAt = new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());

    setAdminMessagesData((current) => [
      {
        id: Date.now(),
        title,
        message,
        createdAt,
      },
      ...current,
    ]);
  };

  const adminStats = useMemo(
    () => ({
      totalStudents: adminStudentsData.length,
      totalCounsellingApplications: adminCounsellingData.length,
      totalPaymentsCompleted: adminPaymentsData.filter(
        (item) => item.status === "Paid",
      ).length,
    }),
    [adminStudentsData, adminCounsellingData, adminPaymentsData],
  );

  const value = useMemo(
    () => ({
      isLoading,
      user,
      adminUser,
      colleges: collegeData,
      counsellingEntries,
      notification,
      adminStudents: adminStudentsData,
      adminColleges: adminCollegesData,
      adminCounsellingRecords: adminCounsellingData,
      adminPayments: adminPaymentsData,
      adminMessages: adminMessagesData,
      adminStats,
      setNotification,
      registerUser,
      loginUser,
      loginAdmin,
      logoutAdmin,
      addCounsellingEntry,
      addAdminCollege,
      updateAdminCollege,
      deleteAdminCollege,
      addAdminMessage,
    }),
    [
      isLoading,
      user,
      adminUser,
      collegeData,
      counsellingEntries,
      notification,
      adminStudentsData,
      adminCollegesData,
      adminCounsellingData,
      adminPaymentsData,
      adminMessagesData,
      adminStats,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

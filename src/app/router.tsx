import { Navigate, Route, Routes } from "react-router-dom";
import { WelcomePage } from "../pages/WelcomePage";
import { StartPathPage } from "../pages/StartPathPage";
import { SwipePage } from "../pages/SwipePage";
import { StyleResultPage } from "../pages/StyleResultPage";
import { HomePage } from "../pages/HomePage";
import { WardrobePage } from "../pages/WardrobePage";
import { AddItemPage } from "../pages/AddItemPage";
import { WardrobeItemPage } from "../pages/WardrobeItemPage";
import { ProfilePage } from "../pages/ProfilePage";
export function AppRouter(){return <Routes><Route path="/" element={<WelcomePage/>}/><Route path="/start" element={<StartPathPage/>}/><Route path="/swipe" element={<SwipePage/>}/><Route path="/style-result" element={<StyleResultPage/>}/><Route path="/home" element={<HomePage/>}/><Route path="/wardrobe" element={<WardrobePage/>}/><Route path="/wardrobe/:id" element={<WardrobeItemPage/>}/><Route path="/add-item" element={<AddItemPage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;}

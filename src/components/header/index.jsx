import React, { memo, useState } from "react";
import { PiChefHatBold } from "react-icons/pi";
import { Link, useLocation, useParams } from "react-router";
import Button from "../button";
import { BiCoffeeTogo } from "react-icons/bi";
import { BROWSE_TEXT, BUY_ME_COFFEE_TEXT } from "../../constant";
import { LogIn } from "lucide-react";
import Text from "../text";
import AuthModal from "../../auth/authModel";
import FavoriteMealsAsideModel from "../model-favorite-meals-aside";
import { useGlobalContext } from "../../context/GlobalState";
import Profile from "../user-profile";
import dashboard from "../../pages/dashboard";
 //on recipe page heading should contain the recipe name and second word should be recipe
 //on category page heading should contain the category name and last word category 
const Header = memo((props) => {
    const { strMeal = "strMeal", strArea = "strArea" } = props;
    const [showFavoritesModel, setShowFavoritesModel] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const{recipeName,categoryName} = useParams() 
    const{user} = useGlobalContext()
       
    let firstWord = "Browse"
    let secondWord = "Recipe";

    if(recipeName){
        firstWord = recipeName;
    }
    else if(categoryName){
        firstWord = categoryName;
        secondWord = "Category";
    }

    return (
        <>
            <header className="backdrop-blur-sm border-b border-orange-500/20 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Link to={"/"} className="bg-orange-500 p-2 rounded-lg">
                                <PiChefHatBold className="h-8 w-8 text-white" />
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold">
                                    <span className="text-orange-500">
                                        {firstWord.toUpperCase() + " "}
                                        {}
                                    </span>
                                    {secondWord.toUpperCase()}
                                </h1>
                                <p className="text-slate-400 text-sm">{strArea} Cuisine</p>
                            </div>
                        </div>
                        <nav className="flex items-center gap-2">
                            <a href="#categories">{BROWSE_TEXT}</a>
                            <Button
                                onClick={() => setShowFavoritesModel(true)}
                                className={"text-orange-600 font-bold"}
                            >
                                Favorites Meal
                            </Button>
                            <Button className={"bg-orange-600 text-white font-bold py-2 px-4"}>
                                <BiCoffeeTogo />
                                <Text>{BUY_ME_COFFEE_TEXT}</Text>
                            </Button>
                            {/* {user?<Profile/>: <Button className="bg-gray-800 text-white py-2 px-4 font-bold"
                                onClick={function () {
                                    setShowAuthModal(true);
                                }}>
                                <LogIn />
                                <Text>Sign In</Text>
                            </Button>}                            */}
                        </nav>
                    </div>
                </div>

            </header>
            {showAuthModal && (
                <AuthModal setShowAuthModal={setShowAuthModal} />
            )}
            {showFavoritesModel && (
                <FavoriteMealsAsideModel close={() => setShowFavoritesModel(false)} />
            )}
        </>)
})

export default Header;

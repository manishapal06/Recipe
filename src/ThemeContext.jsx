import{Children, createContext,useContext,useState,usecontext} from "react";
const ThemeContext=createContext();
export const ThemeProvider=({children})=> {
    const [theme,setTheme]= useState("ligth");
    const toggleTheme=() => setTheme(prev =>(prev==="light"? "dark" : "light"));
    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            <div className={theme} style={{
                height:'100vh'
            }}>{children}</div>
        </ThemeContext.Provider>
    );
};
export const useTheme=() =>
    useContext(ThemeContext);
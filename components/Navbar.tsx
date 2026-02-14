import { Box } from "lucide-react"
import { Button } from "./ui/Buttons";
import { useOutletContext } from "react-router";
import { signIN } from "lib/puter.action";

const Navbar = () => {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>();
    const handleAuthClick = async () => {
        if (isSignedIn) {
            try {
                await signOut();
            } catch (e) {
                console.log(`Puter Sign Out error: ${e}`)
            }
            return
        }
        try {
            await signIN();
        } catch (e) {
            console.log(`Puter Sign In error: ${e}`);
        }
    }
    return (
        <header className='navbar'>
            <nav className='inner'>
                <div className='left'>
                    <div className='brand'>
                        <Box className="logo" />
                        <span className="name ">Mushtaq</span>
                    </div>
                    <ul className="links">
                        <a href="#">Product</a>
                        <a href="#">Pricing</a>
                        <a href="#">Community</a>
                        <a href="#">Enterprices</a>
                    </ul>
                </div>
                <div className="actions">
                    {isSignedIn ? (
                        <>
                            <span className="greeting">
                                {userName ? `Hi ${userName}` : `Signed In`}
                            </span>
                            <Button size="sm" onClick={handleAuthClick} className="btn">Log Out</Button>
                        </>

                    ) : (
                        <>
                            <Button onClick={handleAuthClick}
                                size="sm" variant="secondary">
                                Log In
                            </Button>
                            <a href="#upload" className="cta">Get Started </a>
                        </>
                    )
                    }



                </div>
            </nav >
        </header >
    )
}

export default Navbar
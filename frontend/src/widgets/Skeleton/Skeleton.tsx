import { Component } from "react";
import "./Skeleton.scss"
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

class Skeleton extends Component {
    render() {
        return (
            <div className="skeleton">
                <Header />
                <Footer />
            </div>
        );
    }
}

export default Skeleton;

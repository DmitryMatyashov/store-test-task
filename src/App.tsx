import { Provider } from "react-redux";
import "antd/dist/reset.css";
import { store } from "./store";
import AppLayout from "./components/layout/AppLayout";
import { BrowserRouter as Router } from "react-router-dom";
import "./style.css";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <AppLayout />
      </Router>
    </Provider>
  );
};

export default App;

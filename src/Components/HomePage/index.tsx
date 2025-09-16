import LineStatusList from "../LineStatusList";
import { HomePageContainer, HomePageTitle } from "./style";

const HomePage = () => {
  return (
    <HomePageContainer aria-label="tube status app">
      <HomePageTitle variant="h3" aria-label="app title">
        London Tube Status App
      </HomePageTitle>
      <LineStatusList />
    </HomePageContainer>
  );
};

export default HomePage;

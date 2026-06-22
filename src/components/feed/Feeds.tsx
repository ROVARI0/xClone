import CreatePostsAction from "./CreatePostsAction";
import Container from "../layouts/Container";

export default function Feeds() {
  return (
    <Container title="For you">
      <CreatePostsAction />;
    </Container>
  );
}

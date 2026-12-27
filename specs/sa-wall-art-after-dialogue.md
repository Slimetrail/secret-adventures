# Wall art after dialogue (t3482u, vc19)

Jeremy: "Make sure to allow the player to see the wall art after they are done talking"

- During wall-art dialogue, keep the borderless standing characters and translucent dialogue box.
- After the final spoken line over a wall painting, including queued companion lines and branching replies, fade out the characters and dialogue box.
- Show the entire painting with object-fit: contain on a dark stone background. The 28 wall paintings are portrait images, but wider than the phone screen, so covering the screen would crop their sides.
- Place the "Tap anywhere to continue" hint below the painting. One tap, Space, or Enter closes the view and runs the normal completion callback.
- Art-only wall views open directly in this inspection state and close with one tap.
- The pre-boss letter is already displayed whole without character cutouts; after its lines it proceeds directly to the door locks.
- Tavern, inn, camp, and other non-wall dialogue close immediately after the final line.

<script>
import GoobApp from "#lib/assets/projects/goobapp.png";
import Goobsky from "#lib/assets/projects/goobsky.png";
import WonkyWindow from "#lib/assets/projects/wonky-window.svg";
import Yusic from "#lib/assets/projects/yusic.png";
import TextBlock from "#lib/components/ui/TextBlock.svelte";
import Title from "#lib/components/ui/Title.svelte";
import { SITE_NAME } from '../../consts';
import ProjectItem from '../../lib/components/ui/ItemElement.svelte';
</script>

<Title subtitle="anything else i made that's NOT a game"><a href="/">/</a>projects</Title>

<div class="flex flex-col gap-5">
    <ProjectItem
    title="yusic"
    description="YouTube, but for music... but not YouTube music! Upload songs, comment, like, and listen. Basically my introduction into Svelte and SvelteKit, and I spent way too long and ruined my sleep schedule way too many times on this. Powered by Cloudflare R2 for the storage and Neon for the database."
    image={Yusic}>
        <a href="https://yusic.net/" target="_blank" rel="noopener noreferrer" class="link-bg">yusic.net</a>
        <a href="https://yusic.pages.dev/" target="_blank" rel="noopener noreferrer" class="link-bg">yusic.pages.dev (if i didn't wanna renew the yusic.net domain haha)</a>
        <a href="https://yusic.netlify.app/" target="_blank" rel="noopener noreferrer" class="link-bg">yusic.netlify.app (backup to the backup)</a>
    </ProjectItem>

    <ProjectItem
    title="GoobApp"
    description="An... interesting... chat app, featuring the mascot Goofy Goober! Originally, I made this to 'compete' with my friend who was making his own, but I also used it as my project to help me learn web development for the first time (React). I'm sorry about the UI (it was my first website, okay?). Likely, the database is down, but no worries! It's open source, so feel free to self host it if you want to for some reason."
    image={GoobApp}>
        <a href="https://goobapp.pages.dev/" target="_blank" rel="noopener noreferrer" class="link-bg">goobapp.pages.dev</a>
        <a href="https://github.com/GoobApp/goobapp/" target="_blank" rel="noopener noreferrer" class="link-bg">View the GitHub repository</a>
    </ProjectItem>

    <ProjectItem
    title="goobsky"
    description="I wanted to scroll Bluesky, but I also wanted to code, so... meet your next Bluesky client! Created in Svelte once again, it gave some nice practice working with others' APIs. Browse the public feed, or log in to view your personalized feeds or post your own content. Additionally, it gave me some more UI practice. Compared to GoobApp, it's night and day. Ironically, I still don't scroll either (too much hate and ragebait), but hey, it was a fun project!"
    image={Goobsky}>
        <a href="https://goobsky.pages.dev/" target="_blank" rel="noopener noreferrer" class="link-bg">goobsky.pages.dev</a>
        <a href="https://github.com/Precontation/goobsky/" target="_blank" rel="noopener noreferrer" class="link-bg">View the GitHub repository</a>
    </ProjectItem>

    <ProjectItem
    title="Wonky Window"
    description="An open-source, cross-platform fidget for your computer. Drag around a translucent window and watch it bounce, or catch it and throw it again. Programmed in Python, it also gave me good experience setting up and making a nice-looking Github page, along with making something I unironically use while bored."
    image={WonkyWindow}>
        <a href="https://github.com/Precontation/Wonky-Window/releases/latest" target="_blank" rel="noopener noreferrer" class="link-bg">Get the latest release</a>
        <a href="https://github.com/Precontation/Wonky-Window/" target="_blank" rel="noopener noreferrer" class="link-bg">View the GitHub repository</a>
    </ProjectItem>

    <TextBlock>
        <h2 class="text-2xl font-bold">That's not all!</h2>
        There's so much more <a href="https://github.com/Precontation" target="_blank" rel="noopener noreferrer">on my GitHub</a> that I've made over the years, but these are my favorite projects currently.
    </TextBlock>
</div>

<title>projects • {SITE_NAME}</title>

<style>
    .link-bg {
        border-radius: var(--radius-theme);
        padding: calc(var(--spacing) * 5);
        align-items: center;
        align-content: center;
        background-color: rgb(255 255 255 / 10%);
        color: white;
    }

    .link-bg:hover {
        background-color: rgb(255 255 255 / 5%);
    }
</style>

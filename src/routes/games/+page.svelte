<script>
import BananaRun2 from "#lib/assets/games/banana-run-2.png";
import BananaRun3 from "#lib/assets/games/banana-run-3.png";
import BananaRun from "#lib/assets/games/banana-run.png";
import BananaSouls from "#lib/assets/games/banana-souls.png";
import CFPWatch from "#lib/assets/games/click-for-points-watch.png";
import ClicksAndPoints from "#lib/assets/games/clicks-and-points.png";
import Plat from "#lib/assets/games/plat.png";
import ItchLogo from "#lib/assets/storefronts/itchio-logo-white.png";
import DownloadFromGithubRelease from "#lib/components/ui/DownloadFromGithubRelease.svelte";
import TextBlock from "#lib/components/ui/TextBlock.svelte";
import Title from "#lib/components/ui/Title.svelte";
import { SITE_NAME } from '../../consts';
import GameItem from '../../lib/components/ui/ItemElement.svelte';
</script>

<Title subtitle="the good, the bad, and the ugly"><a href="/">/</a>games</Title>

<div class="flex flex-col gap-5">
    <GameItem
    title={"click for points"}
    description="My first (and still my only) game I've published on Steam! Quick warning-it's not good. But it's cool to brag about how I have a game on Steam!"
    image={'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2159370/header.jpg?t=1722301550'}>
            <iframe src="https://store.steampowered.com/widget/2159370/"
            title="Click for Points Steam embed"
            frameborder="0"
            width="400"
            height="190"></iframe>
            <a href="https://cfp.precontation.me/" target="_blank" rel="noopener noreferrer" class="link-bg">Try a dumb web remake</a>
    </GameItem>

    <GameItem
    title={"click for points watch"}
    description="No game can go without its watchOS companion app! I just had some fun learning a bit of SwiftUI to make this lil' clicker game for your Apple Watch :)"
    image={CFPWatch}>    
        <a href="https://apps.apple.com/us/app/click-for-points-watch/id6748975895?itscg=30200&itsct=apps_box_badge&mttnsubad=6748975895" style="display: inline-block;">
        <img src="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1753228800" alt="Download on the App Store" style="width: 246px; height: 82px; vertical-align: middle; object-fit: contain;" />
        </a>
    </GameItem>

    <GameItem
    title="clicks & points"
    description={`As the sequel to the world-renowned game Click For Points, I decided to actually make something decent. It's still a work-in-progress, but it's getting fun! This is by far my best and highest effort game so far. Additionally, I moved from Unity in my older projects to Godot for the first time, and I won't look back!
    
    Also, my friend really wanted this, so if you want the Android SHA-256 certificate fingerprint, here it is: <code>8d60c3860ead2e99d7e6d65eb2f25b3334e262cf80fcbb76f70b906f7bd83844</code>`}
    image={ClicksAndPoints}>
        <DownloadFromGithubRelease apiUrl="https://api.github.com/repos/Precontation/clicks-and-points/releases?per_page=1" class="link-bg"/>
        <a href="https://github.com/Precontation/clicks-and-points/releases" target="_blank" rel="noopener noreferrer" class="link-bg">View release history</a>
        <a href="https://precontation.itch.io/clicks-and-points" target="_blank" rel="noopener noreferrer" class="link-bg">Play on<img src={ItchLogo} alt="itch.io" width="150"></a>
        <a href="https://clicks-and-points.precontation.me/" target="_blank" rel="noopener noreferrer" class="link-bg">or just here (boringggg)</a>
        <a href="https://testflight.apple.com/join/zay7hvxT" target="_blank" rel="noopener noreferrer" class="link-bg">Join the iOS beta!</a>
    </GameItem>

    <GameItem
    title="untitled platformer game"
    description="I started working on this and had big plans, until I started working on a level editor and lost all motivation, which encouraged me to start working on Clicks & Points. Inspired by Hollow Knight pogoing, you can attack spikes or enemies and chain jumps to gain a lot of speed."
    image={Plat}>
        <a href="https://plat.precontation.me/" target="_blank" rel="noopener noreferrer" class="link-bg">Play on web</a>
    </GameItem>

    <GameItem
    title="banana run"
    description="Stupid running mobile game I made in a week of a random Unity asset (the Banana Man!) running, collecting yellow bananas and dodging red ones. Unfortunately, it's now lost media TwT"
    image={BananaRun}>
    </GameItem>

    <GameItem
    title="banana run 2"
    description="For some reason I decided to make a sequel of the original, though it's pretty much exactly the same. This one, however, isn't lost media!"
    image={BananaRun2}>
        <a href="https://br2.precontation.me/" target="_blank" rel="noopener noreferrer" class="link-bg">Play on web</a>
        <a href="https://apps.apple.com/us/app/banana-run-2/id6686401930?itscg=30200&itsct=apps_box_badge&mttnsubad=6686401930" style="display: inline-block;">
            <img src="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1776902400" alt="Download on the App Store" style="width: 246px; height: 82px; vertical-align: middle; object-fit: contain;" />
        </a>
    </GameItem>

    <GameItem
    title="banana run 3"
    description="You might be starting to see a pattern, where I make one really terrible game and just keep making sequels to the terrible games, but... welp. here's another sequel. You're no longer limited to a single platform, yet I optimized it even further than the original! I started working on an online mode, then just gave up haha"
    image={BananaRun3}>
        <a href="https://br3.precontation.me/" target="_blank" rel="noopener noreferrer" class="link-bg">Play on web</a>
    </GameItem>

    <GameItem
    title="banana souls"
    description="I learned my lesson when it comes to making too many sequels... so welcome in the spinoffs! It's nothing crazy but I made dodgerolling, attacking, enemies, and NOT the ugliest 3d landscape ive seen in like a single day :D"
    image={BananaSouls}>
        <a href="https://banana-souls.precontation.me/" target="_blank" rel="noopener noreferrer" class="link-bg">Play on web</a>
    </GameItem>

    <GameItem
    title="scratch :)"
    description="I have a bunch of games on Scratch, so I have listed some of my favorites below. While it IS block coding, it's also very limited, forcing you to think outside of the box in certain aspects. For example, in the game Amazing Game idk name yet, I have an external server running that encodes and decodes numeric-only cloud variables to host a leaderboard in-game."
    image="https://scratch.mit.edu/favicon.ico"
    >
        <a href="https://scratch.mit.edu/users/SupKittyMeow/" target="_blank" rel="noopener noreferrer" class="link-bg">Main profile</a>
        <a href="https://scratch.mit.edu/projects/1175964459/" target="_blank" rel="noopener noreferrer" class="link-bg">Amazing Game idk name yet, my best project</a>
        <a href="https://scratch.mit.edu/projects/1204363310/" target="_blank" rel="noopener noreferrer" class="link-bg">Sand Sim 3.0</a>
        <a href="https://scratch.mit.edu/projects/888065266/" target="_blank" rel="noopener noreferrer" class="link-bg">Alpha Piggy</a>
        <a href="https://scratch.mit.edu/projects/1063569698/" target="_blank" rel="noopener noreferrer" class="link-bg">3D Racer</a>
    </GameItem>

    <TextBlock>
        I do have some more games... somewhere, even a pretty good one called Bonk!, but uh yeah it's getting late and I don't have it linked anywhere :)
    </TextBlock>
</div>

<title>games • {SITE_NAME}</title>
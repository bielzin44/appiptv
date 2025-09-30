
function init()
    m.top.functionName = "onVideoPlayerScreenEvent"
    m.videoPlayer = m.top.findNode("videoPlayer")
    m.channelTitleLabel = m.top.findNode("channelTitleLabel")
    m.loadingLabel = m.top.findNode("loadingLabel")

    m.videoPlayer.observeField("state", "onVideoPlayerStateChange")

    if m.global.channelUrl <> invalid
        m.videoPlayer.content = CreateObject("roSGNode", "ContentNode")
        m.videoPlayer.content.url = m.global.channelUrl
        m.videoPlayer.content.title = m.global.channelTitle
        m.channelTitleLabel.text = m.global.channelTitle
        m.videoPlayer.play = true
        m.loadingLabel.visible = true
    end if
end function

function onVideoPlayerStateChange()
    state = m.videoPlayer.state
    print "Video Player State: " + state

    if state = "playing"
        m.loadingLabel.visible = false
    else if state = "buffering"
        m.loadingLabel.visible = true
    else if state = "error"
        print "Erro de reprodução de vídeo!"
        m.loadingLabel.visible = false
        m.channelTitleLabel.text = "Erro ao reproduzir: " + m.global.channelTitle
    end if
end function

function onKeyEvent(key as String, press as Boolean)
    if press
        if key = "back"
            m.top.close = true
            return true
        else if key = "play" or key = "play_pause"
            if m.videoPlayer.state = "playing"
                m.videoPlayer.play = false
            else
                m.videoPlayer.play = true
            end if
            return true
        end if
    end if
    return false
end function


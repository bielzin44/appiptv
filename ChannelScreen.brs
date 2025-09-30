
function init()
    m.top.functionName = "onChannelScreenEvent"
    m.channelGrid = m.top.findNode("channelGrid")
    m.loadingLabel = m.top.findNode("loadingLabel")
    m.errorLabel = m.top.findNode("errorLabel")

    m.channelGrid.observeField("itemSelected", "onChannelSelected")

    fetchChannels()
end function

function fetchChannels()
    m.loadingLabel.visible = true
    m.channelGrid.visible = false
    m.errorLabel.visible = false

    port = CreateObject("roMessagePort")
    req = CreateObject("roUrlTransfer")
    req.SetMessagePort(port)
    req.SetUrl("http://localhost:8000/channels") ' TODO: Mudar para o IP do backend
    
    ' Adicionar cabeçalho de autenticação (simplificado para demonstração)
    ' Em um ambiente real, você faria uma requisição de login primeiro para obter o token
    username = "user"
    password = "password"
    
    ' Base64 encode "username:password"
    encodedCredentials = Base64Encode(username + ":" + password)
    req.AddHeader("Authorization", "Basic " + encodedCredentials)

    if req.AsyncGetToString()
        msg = wait(0, port)
        if type(msg) = "roUrlEvent"
            if msg.GetResponseCode() = 200
                jsonStr = msg.GetString()
                parseChannels(jsonStr)
            else
                print "Erro ao carregar canais: " + msg.GetResponseCode()
                m.errorLabel.visible = true
            end if
        end if
    else
        print "Falha na requisição HTTP para canais."
        m.errorLabel.visible = true
    end if

    m.loadingLabel.visible = false
end function

function parseChannels(jsonStr as String)
    json = ParseJson(jsonStr)
    if type(json) = "roArray"
        content = CreateObject("roSGNode", "ContentNode")
        for each channel in json
            item = content.CreateChild("ContentNode")
            item.url = channel.url
            item.title = channel.name
            item.shortDescription = channel.category
            item.HDPosterUrl = "pkg:/images/default_channel_poster.png" ' Poster padrão
        end for
        m.channelGrid.content = content
        m.channelGrid.visible = true
        m.channelGrid.setFocus(true)
    else
        print "Erro ao parsear JSON de canais."
        m.errorLabel.visible = true
    end if
end function

function onChannelSelected()
    focusedItem = m.channelGrid.focusedItem
    if focusedItem <> invalid
        print "Canal selecionado: " + focusedItem.title + " (" + focusedItem.url + ")"
        
        ' Navegar para a tela do player
        playerScreen = CreateObject("roSGNode", "VideoPlayerScreen")
        playerScreen.channelUrl = focusedItem.url
        playerScreen.channelTitle = focusedItem.title
        m.top.GetScene().GetChild(0).ObserveField("closed", "onPlayerScreenClosed")
        m.top.GetScene().GetChild(0).SetFocus(false)
        m.top.GetScene().GetChild(0).visible = false
        m.top.GetScene().GetChild(0).SetFocus(false)
        m.top.AddChild(playerScreen)
    end if
end function

function onPlayerScreenClosed()
    m.top.GetScene().GetChild(0).visible = true
    m.top.GetScene().GetChild(0).SetFocus(true)
end function

